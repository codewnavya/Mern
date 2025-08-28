import Dance from "../model/Dance.js"

export async function getDances(req, res) {
    try {
        const dances = await Dance.find().sort({ createDance: -1 }); //sorts in the format, where which is created first comes at the top
        res.status(200).json(dances)
    }
    catch (error) {
        console.error("smthg went wrong - ", error);
        res.status(500).json({ message: "Internal server error" });
    }

    // res.status(200).send("ypu fetched router"); //send - displays the message on the html page
};

export async function createDance(req, res) {
    try {
        const { title, content } = req.body;
        const newDance = new Dance({ title, content });
        const savedDance = await newDance.save(); // const savedDance = 
        res.status(201).json(savedDance);
    } catch (error) {
        console.log("smthg went wrong - ", error)
        res.status(500).json({ message: "Internal server error" })
    };
};
export async function updateDance(req, res) {
    try {
        const { title, content } = req.body;
        const updatingDance = await Dance.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true, }
        );
        if (!updatingDance) return res.status(404).json({ message: "not found" });
        // res.status(200).json(updatedDance);
        // res.status(200).json({ message: "dance routine updated" });
    }
    catch (error) {
        console.log("smthg went wrong - ", error)
        res.status(500).json({ message: "Internal server error" })
    }
}
// export function updateDance(req, res) {
//     res.status(200).json({ message: "dance routine updated" });
// }

export async function deleteDance(req, res) { //that sprcific id is to be updated
    try {
        const { title, content } = req.body;
        const deleting = await Dance.findByIdAndDelete(req.params.id);
        if (!deleting) return res.status(404).json({ message: "not able to delete" });
        res.status(200).json(deleting);
    }
    catch (error) {
        console.log("smthg went wrong - ", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// res.status(200).json({ message: "dance routine deleted" });