export default {
  name: "Cart",
  data() {
    return {
      cart: [],
      showCart: false,
    };
  },
  computed: {
    cartQuantity() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    cartSubtotal() {
      return this.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
    },
  },
  mounted() {
    // Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    this.cart = savedCart;

    // If empty, optionally load from cart.json
    if (this.cart.length === 0) {
      fetch("/cart.json")
        .then((res) => res.json())
        .then((data) => {
          this.cart = data;
          this.saveCart();
        })
        .catch((err) => console.error("Error loading cart:", err));
    }
  },
  watch: {
    // Keep badge updated in localStorage
    cart: {
      handler(newCart) {
        localStorage.setItem("cart", JSON.stringify(newCart));
        localStorage.setItem("cartQuantity", this.cartQuantity);
      },
      deep: true,
    },
  },
  methods: {
    saveCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },
    addToCart(product) {
      const existing = this.cart.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        this.cart.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart(id) {
      this.cart = this.cart.filter((item) => item.id !== id);
    },
    clearCart() {
      this.cart = [];
    },
  },
};
