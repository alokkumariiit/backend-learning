import express from "express";
import { Router } from "express";
import { home , insertManyUsers ,createUser, updateByEmail,updateUser,deleteUser , readUser , deleteUserByUserName , updateByUserName} from "../controllers/user.controllers.js";
let userRouter = express.Router();

userRouter.get("/", home);

//CREATE USER

// userRouter.post("/users",createUser );

//INSERT MANY USERS AT A TIME

userRouter.post("/users", insertManyUsers);

//RETRIEVE USER

userRouter.get("/read", readUser);


userRouter.get("/read/:userName", updateByUserName);


//UPDATE USER

// userRouter.put("/update/:username", updateByUserName);

userRouter.put("/update",updateByEmail );


//DELETE USER

userRouter.delete("/delete", deleteUser);

// userRouter.delete("/delete/:username", deleteUserByUserName);

export default userRouter;