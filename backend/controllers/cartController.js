const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Add product to cart or initialize new cart
// @route   POST /api/cart
// @access  Private (Requires token)
const addToCart = async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;

        // Validation
        if (!productId) {
            res.status(400);
            throw new Error('Please provide a productId');
        }

        // Check if product actually exists
        const product = await Product.findById(productId);
        if (!product) {
            res.status(404);
            throw new Error('Product not found in store');
        }

        let cart = await Cart.findOne({ userId: req.user._id });

        if (cart) {
            // Cart exists for user
            let itemIndex = cart.products.findIndex(p => p.productId.toString() === productId);

            if (itemIndex > -1) {
                // Product exists in cart, update quantity (adding to existing)
                let item = cart.products[itemIndex];
                item.quantity += quantity || 1;
                cart.products[itemIndex] = item;
            } else {
                // Product does not exist in cart, add new item
                cart.products.push({ productId, quantity: quantity || 1 });
            }
            cart = await cart.save();
            return res.status(200).json(cart);
        } else {
            // No cart for user, create new cart
            const newCart = await Cart.create({
                userId: req.user._id,
                products: [{ productId, quantity: quantity || 1 }]
            });
            return res.status(201).json(newCart);
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update cart item quantity (overwrite quantity, not add)
// @route   PUT /api/cart/:id (Here :id is the productId inside the cart to be updated)
// @access  Private
const updateCartItem = async (req, res, next) => {
    try {
        const productId = req.params.id;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            res.status(400);
            throw new Error('Please provide a valid quantity (1 or more)');
        }

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            res.status(404);
            throw new Error('Cart not found');
        }

        let itemIndex = cart.products.findIndex(p => p.productId.toString() === productId);

        if (itemIndex > -1) {
            // Update quantity
            cart.products[itemIndex].quantity = quantity;
            cart = await cart.save();
            res.status(200).json(cart);
        } else {
            res.status(404);
            throw new Error('Item not found in cart');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Remove product from cart
// @route   DELETE /api/cart/:id (Here :id is the productId to remove)
// @access  Private
const removeFromCart = async (req, res, next) => {
    try {
        const productId = req.params.id;

        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            res.status(404);
            throw new Error('Cart not found');
        }

        let itemIndex = cart.products.findIndex(p => p.productId.toString() === productId);

        if (itemIndex > -1) {
            // Remove item from array
            cart.products.splice(itemIndex, 1);
            cart = await cart.save();
            res.status(200).json(cart);
        } else {
            res.status(404);
            throw new Error('Item not found in cart');
        }

    } catch (error) {
        next(error);
    }
};

module.exports = {
    addToCart,
    updateCartItem,
    removeFromCart
};
