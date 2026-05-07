import { getAll, getById, create, update, remove } from "../services/wine-service.js";

export const getAllWines = (req,res) => {
    res.status(200).json({
        message: "Wines retrived succesfully",
        data: getAll()
    });
}
export const getWinesById = (req,res) => {
    const id = Number(req.params.id);
    const wine = getById(id);
    if(wine) res.status(200).json({
        message: "Wines found",
        data: wine
    });
    res.status(404).json({
        message: `Wine with id: ${id} not found`,
        data: null
    });
}

export const createWine = (req, res) => {
    const {name, year} = req.body;

    if(!name || !year){
        return res.status(400).json({
            message: "Name and year are required",
            data: null
        })
    }

    const newWine = create({name, year});

    res.status(201).json({
        message: "Wine created succsesfully",
        data: newWine
    });
}

export const updateWine = (req, res) => {
    const id = Number(req.params.id);
    const { name, year } = req.body;
    if(!name || !year){
        return res.status(400).json({
            message: "PUT requires both name and year",
            data: null
        })
    }
     const updatedWine = update(id, {name, year});

     if(!updatedWine) return res.status(404).json({
        message: `wine not found. ID: ${id}`,
        data: null
     })

     res.status(200).json({
        message: "wine updated successfully",
        data: updatedWine
     })
}

export const deleteWine = (req, res) => {
    const id = Number(req.params.id);

    const deleted = remove(id);

    if (!deleted) {
        return res.status(404).json({
            message: `Wine with id ${id} not found.`,
            data: null
        });
    }

    res.status(200).json({
        message: "Wine deleted successfully.",
        data: null
    });
}