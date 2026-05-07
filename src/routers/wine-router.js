import { Router } from "express";
import { getAllWines, getWinesById, createWine, updateWine, deleteWine } from "../controllers/wine-controler.js";

export const router = Router();
//Return all of the wines
router.get("/", getAllWines);
//Creates a new wine with a name and year in a body JSON
router.post("/", createWine);
//Updates an exisiting wine with a name and year in a body JSON, selected by id param
router.put("/:id", updateWine);
//Returns a wine using id param
router.get("/:id", getWinesById);
//DELETE removes a resource by id
router.delete("/:id", deleteWine);
