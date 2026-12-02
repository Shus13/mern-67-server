import { Router } from "express"
import authRouter from "./AuthRouter"
import BannerRouter from "./BannerRouter"
import TestRouter from "./TestRouter"
import CategoryRouter from "./CategoryRouter"
import userRouter from "./UserRouter"

const router: Router = Router()

router.use('/', TestRouter)
router.use('/auth', authRouter)
router.use('/user', userRouter)
router.use('/banner', BannerRouter)
router.use('/category', CategoryRouter)



// Products
// public
router.get('/product/getForHome', (_, res) => {
    res.json({
        result: null,
        message: "Product fetched successfully at Home"
    })
})
router.get('/product/:prodSlug/detail', (req, res) => {
    res.json({
        result: req.params,
        message: "Product fetched successfully"
    })
})

// private
router.post('/product', (_, res) => {
    res.json({
        result: null,
        message: "Product created successfully"
    })
})
router.get('/product', (_, res) => {
    res.json({
        result: null,
        message: "Products fetched successfully"
    })
})
router.get('/product/:productId', (req, res) => {
    res.json({
        result: req.params,
        message: "Single Product fetched successfully"
    })
})
router.put('/product/:productId', (req, res) => {
    res.json({
        result: req.params,
        message: "Product edited successfully"
    })
})
router.delete('/product/:productId', (req, res) => {
    res.json({
        result: req.params,
        message: "Product deleted successfully"
    })
})

// Carts and chechouts
// private
router.post('/cart', (_, res) => {
    res.json({
        result: null,
        message: "Cart created successfully"
    })
})
router.get('/cart', (_, res) => {
    res.json({
        result: null,
        message: "Carts fetched successfully"
    })
})
router.get('/cart/:cartId', (req, res) => {
    res.json({
        result: req.params,
        message: "Single Cart fetched successfully"
    })
})
router.put('/cart/:cartId', (req, res) => {
    res.json({
        result: req.params,
        message: "Cart edited successfully"
    })
})

// Chats
// private
router.post('/chat', (_, res) => {
    res.json({
        result: null,
        message: "Chat created successfully"
    })
})
router.get('/chat', (_, res) => {
    res.json({
        result: null,
        message: "Chat fetched successfully"
    })
})
router.get('/chat/:chatId', (req, res) => {
    res.json({
        result: req.params,
        message: "Chat fetched successfully"
    })
})
router.put('/chat/:chatId', (req, res) => {
    res.json({
        result: req.params,
        message: "Chat edited successfully"
    })
})
router.delete('/chat/:chatId', (req, res) => {
    res.json({
        result: req.params,
        message: "Chat deleted successfully"
    })
})

// Rate and reviews
// private
router.post('/rate', (_, res) => {
    res.json({
        result: null,
        message: "Rating created successfully"
    })
})
router.get('/rate', (_, res) => {
    res.json({
        result: null,
        message: "Ratings fetched successfully"
    })
})
router.get('/rate/:rateId', (req, res) => {
    res.json({
        result: req.params,
        message: "Single Rating fetched successfully"
    })
})
router.put('/rate/:rateId', (req, res) => {
    res.json({
        result: req.params,
        message: "Rating edited successfully"
    })
})
router.delete('/rate/:rateId', (req, res) => {
    res.json({
        result: req.params,
        message: "Rating deleted successfully"
    })
})

// User
// private
router.post('/user', (_, res) => {
    res.json({
        result: null,
        message: "User created successfully"
    })
})
router.get('/user', (_, res) => {
    res.json({
        result: null,
        message: "Users fetched successfully"
    })
})
router.get('/user/:userId', (req, res) => {
    res.json({
        result: req.params,
        message: "Single User fetched successfully"
    })
})
router.put('/user/:userId', (req, res) => {
    res.json({
        result: req.params,
        message: "User edited successfully"
    })
})
router.delete('/user/:userId', (req, res) => {
    res.json({
        result: req.params,
        message: "User deleted successfully"
    })
})

export default router