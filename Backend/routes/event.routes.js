import { Router } from "express";
import { admin, protect } from "../middlewares/auth.middleware.js";
import { createEvent, deleteEvent, getAllEvents, getEventById, updateEvent } from "../controllers/event.controller.js";

const router = Router();

router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.post('/', protect, admin, createEvent);
router.put('/:id', protect, admin, updateEvent);
router.delete('/:id', protect, admin, deleteEvent);

export const eventRouter = router;
