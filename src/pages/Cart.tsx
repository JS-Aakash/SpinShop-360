import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Particles } from '@/components/Particles';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/useCart';
import { products } from '@/data/products';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingCart, Sparkles, Lock, Package, RefreshCw } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, loading } = useCart();
  const [processingCheckout, setProcessingCheckout] = useState(false);

  if (!user) {
    navigate('/auth');
    return null;
  }

  const cartWithProducts = cartItems.map(item => ({
    ...item,
    product: products.find(p => p.id === item.product_id)!
  })).filter(item => item.product);

  const subtotal = cartWithProducts.reduce((sum, item) => 
    sum + (item.product.price * item.quantity), 0
  );

  const savings = cartWithProducts.reduce((sum, item) => 
    sum + ((item.product.originalPrice - item.product.price) * item.quantity), 0
  );

  const total = subtotal;

  const handleCheckout = () => {
    setProcessingCheckout(true);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        <Particles />
        <Header />
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <ShoppingCart className="w-16 h-16 text-primary animate-pulse mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <Particles />
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <Header />

      <div className="relative z-10 container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6 gap-2 hover:gap-3 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Continue Shopping
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <ShoppingCart className="w-8 h-8 text-primary" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Shopping Cart
          </h1>
          {cartWithProducts.length > 0 && (
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {cartWithProducts.length} {cartWithProducts.length === 1 ? 'item' : 'items'}
            </Badge>
          )}
        </div>

        {cartWithProducts.length === 0 ? (
          <Card className="glass-panel p-12 text-center border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors">
            <div className="max-w-md mx-auto">
              <div className="relative inline-block mb-6">
                <ShoppingCart className="w-20 h-20 text-muted-foreground/40" />
                <Sparkles className="w-6 h-6 text-primary absolute -top-2 -right-2 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">
                Add some amazing products to get started!
              </p>
              <Button 
                onClick={() => navigate('/')}
                className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                Start Shopping
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartWithProducts.map((item) => (
                <Card key={item.id} className="glass-panel p-6 group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-border/50">
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div 
                      className="relative w-32 h-32 rounded-xl flex-shrink-0 overflow-hidden cursor-pointer group/image"
                      onClick={() => navigate(`/product/${item.product.id}`)}
                    >
                      {/* Background gradient overlay */}
                      <div 
                        className="absolute inset-0 opacity-20"
                        style={{
                          background: `linear-gradient(135deg, ${item.selected_color}, ${item.selected_color}dd)`
                        }}
                      />
                      
                      {/* Product Image */}
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-full h-full object-cover group-hover/image:scale-110 transition-transform duration-500"
                      />

                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/image:translate-x-full transition-transform duration-1000" />

                      {/* Discount Badge */}
                      {item.product.discount && (
                        <Badge 
                          variant="destructive" 
                          className="absolute top-2 right-2 text-xs shadow-lg"
                        >
                          {item.product.discount}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 
                        className="font-bold text-xl mb-1 cursor-pointer hover:text-primary transition-colors line-clamp-1"
                        onClick={() => navigate(`/product/${item.product.id}`)}
                      >
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                        {item.product.tagline}
                      </p>
                      
                      {/* Color Selection */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm text-muted-foreground">Color:</span>
                        <div 
                          className="w-6 h-6 rounded-full border-2 border-primary shadow-md"
                          style={{ backgroundColor: item.selected_color }}
                        />
                      </div>

                      {/* Price */}
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          ${item.product.price}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          ${item.product.originalPrice}
                        </span>
                      </div>

                      {/* Savings per item */}
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                        Save ${(item.product.originalPrice - item.product.price).toFixed(2)} per item
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 hover:scale-110 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 glass-panel rounded-xl p-1 border border-border/50">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 hover:bg-primary/10 hover:text-primary transition-all"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 hover:bg-primary/10 hover:text-primary transition-all"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Subtotal</p>
                        <p className="text-lg font-bold text-primary">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="glass-panel p-6 sticky top-24 border-2 border-primary/20">
                {/* Header */}
                <div className="flex items-center gap-2 mb-6">
                  <Package className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold">Order Summary</h2>
                </div>
                
                {/* Pricing Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Subtotal ({cartWithProducts.length} items)</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">Free</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between text-base bg-green-500/10 -mx-6 px-6 py-3">
                      <span className="text-green-600 dark:text-green-400 font-medium">Total Savings</span>
                      <span className="font-bold text-green-600 dark:text-green-400">-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="border-t-2 border-border pt-4">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button 
                  className="w-full relative overflow-hidden group h-14 text-base font-bold bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/50 transition-all"
                  size="lg"
                  onClick={handleCheckout}
                  disabled={processingCheckout}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {processingCheckout ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Proceed to Checkout
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border/50">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Lock className="w-5 h-5 text-primary" />
                      <span className="text-xs text-muted-foreground">Secure</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Package className="w-5 h-5 text-primary" />
                      <span className="text-xs text-muted-foreground">Free Ship</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <RefreshCw className="w-5 h-5 text-primary" />
                      <span className="text-xs text-muted-foreground">30-Day</span>
                    </div>
                  </div>
                </div>

                {/* Promo Code Section */}
                <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm text-center text-muted-foreground flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span>Promo codes can be applied at checkout</span>
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;