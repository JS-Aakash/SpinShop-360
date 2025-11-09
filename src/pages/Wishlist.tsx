import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Particles } from '@/components/Particles';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWishlist } from '@/hooks/useWishlist';
import { useAuth } from '@/contexts/AuthContext';
import { products } from '@/data/products';
import { Heart, ShoppingCart, ArrowLeft, Sparkles } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const Wishlist = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wishlistItems, removeFromWishlist, loading } = useWishlist();
  const { addToCart } = useCart();

  if (!user) {
    navigate('/auth');
    return null;
  }

  const wishlistProducts = wishlistItems.map(item => ({
    ...item,
    product: products.find(p => p.id === item.product_id)!
  })).filter(item => item.product);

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
          Back to Shopping
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-primary fill-primary animate-pulse" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            My Wishlist
          </h1>
          {wishlistProducts.length > 0 && (
            <Badge variant="secondary" className="text-lg px-4 py-1">
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'}
            </Badge>
          )}
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block">
              <Heart className="w-16 h-16 text-primary animate-pulse mb-4" />
            </div>
            <p className="text-xl text-muted-foreground">Loading your favorites...</p>
          </div>
        ) : wishlistProducts.length === 0 ? (
          <Card className="glass-panel p-12 text-center border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors">
            <div className="max-w-md mx-auto">
              <div className="relative inline-block mb-6">
                <Heart className="w-20 h-20 text-muted-foreground/40" />
                <Sparkles className="w-6 h-6 text-primary absolute -top-2 -right-2 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6">
                Start adding products you love to keep track of them!
              </p>
              <Button 
                onClick={() => navigate('/')}
                className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                Discover Products
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistProducts.map((item) => (
              <Card 
                key={item.id} 
                className="glass-panel overflow-hidden group hover:shadow-2xl hover:shadow-primary/20 hover:scale-[1.02] transition-all duration-300 border border-border/50"
              >
                {/* Product Image */}
                <div 
                  className="aspect-square relative cursor-pointer overflow-hidden"
                  onClick={() => navigate(`/product/${item.product.id}`)}
                >
                  {/* Background gradient overlay */}
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      background: `linear-gradient(135deg, ${item.product.defaultColor}, ${item.product.defaultColor}dd)`
                    }}
                  />
                  
                  {/* Product Image */}
                  <img 
                    src={item.product.image} 
                    alt={item.product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  {/* Badge */}
                  {item.product.badge && (
                    <Badge className="absolute top-3 left-3 z-10 bg-gradient-to-r from-primary to-accent text-white shadow-lg">
                      <Sparkles className="w-3 h-3 mr-1" />
                      {item.product.badge}
                    </Badge>
                  )}

                  {/* Remove from wishlist button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-md hover:bg-destructive/90 hover:scale-110 transition-all shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(item.product.id);
                    }}
                  >
                    <Heart className="w-5 h-5 fill-current text-destructive" />
                  </Button>

                  {/* Discount badge */}
                  <Badge 
                    variant="destructive" 
                    className="absolute bottom-3 right-3 z-10 shadow-lg animate-pulse"
                  >
                    {item.product.discount}
                  </Badge>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <div className="mb-4">
                    <h3 className="font-bold text-lg mb-1 line-clamp-1 group-hover:text-primary transition-colors">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.product.tagline}
                    </p>
                  </div>

                  {/* Colors */}
                  <div className="flex gap-1.5 mb-4">
                    {item.product.colors.slice(0, 5).map((color, index) => (
                      <div
                        key={index}
                        className="w-5 h-5 rounded-full border-2 border-border hover:scale-125 transition-transform cursor-pointer"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                    {item.product.colors.length > 5 && (
                      <div className="w-5 h-5 rounded-full border-2 border-border bg-muted flex items-center justify-center text-[10px] font-semibold">
                        +{item.product.colors.length - 5}
                      </div>
                    )}
                  </div>
                  
                  {/* Price and Action */}
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          ${item.product.price}
                        </span>
                        <span className="text-xs text-muted-foreground line-through">
                          ${item.product.originalPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <Button
                    className="w-full mt-4 gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all"
                    onClick={() => {
                      addToCart(item.product.id, item.product.defaultColor);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;