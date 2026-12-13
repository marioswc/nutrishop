import { categoryService } from '#/services/categories.js';

const getAll = async (_req, res) => {
    try {
        const data = await categoryService.getAllCat();
        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'something failed' });
    }
};

const getById = async (req, res) => {
    const catId = req.params.id;
    try {
        const data = await categoryService.getCatById(catId);
        if (!data) {
            return res.status(404).json({ error: 'item not found' });
        }
        res.status(200).json(data);
    } catch (error) {
        if (error.code === '22P02') {
            return res.status(400).json({ error: 'invalid format for id' });
        }
        console.error(error);
        return res.status(500).json({ error: 'something failed' });
    }
};

const createCategory = async (req, res) => {
    const { name, slug } = req.body ?? {};
    if (!name?.trim() || !slug?.trim()) {
        return res.status(400).json({ error: 'some fields are empty' });
    }

    try {
        const data = await categoryService.createCat(name?.trim(), slug?.trim());

        if (!data) {
            return res.status(400).json({ error: 'failed to create a category' });
        }
        res.status(201).json(data);
    } catch (error) {
        if (error.code === '22P02') {
            return res.status(400).json({ error: 'invalid format' });
        }
        if (error.code === '23502') {
            return res.status(400).json({ error: 'failed to create a new category' });
        }
        if (error.code === '23505') {
            return res.status(409).json({ error: 'category already exists' });
        }

        console.error(error);
        return res.status(500).json({ error: 'something failed' });

    }
};

const deleteCategory = async (req, res) => {
    const catId = req.params.id;
    try {
        const data = await categoryService.deleteCat(catId);
        if (!data) {
            return res.status(404).json({ error: 'item not found' });
        }
        res.sendStatus(204);
    } catch (error) {
        if (error.code === '22P02') {
            return res.status(400).json({ error: 'invalid format' })
        }
        if (error.code === '23503') {
            return res.status(409).json({ error: 'conflict deleting item' })
        }
        console.error(error);
        return res.status(500).json({ error: 'something failed' });
    }
};

const updateCategory = async (req, res) => {
    const catId = req.params.id;
    const { name, slug } = req.body ?? {};
    if (!name?.trim() || !slug?.trim()) {
        return res.status(400).json({ error: 'fields empty' })
    }
    try {
        const data = await categoryService.updateCat(catId, name?.trim(), slug?.trim());
        if (!data) {
            return res.status(404).json({ error: 'content not found' })
        }
        return res.status(200).json(data);
    } catch (error) {

        if (error.code === '23505') {
            return res.status(409).json({ error: 'error editing, already exists' })
        }
        if (error.code === '22P02') {
            return res.status(400).json({ error: 'invalid format' })
        }
        if (error.code === '23503') {
            return res.status(409).json({ error: 'conflict updating' })
        }
        console.error(error);
        return res.status(500).json({ error: 'something failed' });
    }
}

export const categoryController = { getAll, getById, createCategory, deleteCategory, updateCategory };
