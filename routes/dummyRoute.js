import { create, getData } from "../controller/dummyController.js";
import express from "express"



const route = express.Router();


route.post("/create",create);
route.get("/get",getData)

export default route;