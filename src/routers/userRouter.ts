import express from "express";
import {userControllerEmbedded as controller} from "../controllers/UserController.js";

export const userRouter = express.Router();

//мидлВар
userRouter.use((req, res, next) => {
    console.log("Got request " + req.url);
    next();                                     // обязательное использование некст, чтобы обработчик шел дальше по коду
})



///api/users

userRouter.get('/', (req, res) => {
    controller.getAllUsers(req, res);
})
userRouter.post('/',  async (req, res) => {
    await controller.addUser(req, res);
})
userRouter.get('/byId',  (req, res) => {
    controller.getUserById(req, res);
})
userRouter.delete('/',  (req, res) => {
    controller.removeUser(req, res);
})
userRouter.patch('/',  (req, res) => {
    controller.updateUser(req, res);
})
userRouter.get('/byName', (req, res) => {
    controller.getUserByName(req,res);
})