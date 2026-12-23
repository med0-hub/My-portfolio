import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { contactSchema } from '../validators/contact.js';
import { saveContactSubmission } from '../services/contactService.js';

export const contactRouter = Router();

const contactLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many submissions. Please try again later.' },
});

contactRouter.post('/', contactLimit, async (request, response) => {
  const parsed = contactSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({
      message: 'Please check the submitted fields.',
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const result = await saveContactSubmission(parsed.data);
    response.status(200).json(result);
  } catch (error) {
    console.error('Contact submission failed');
    response.status(500).json({ message: 'Unable to process the submission right now.' });
  }
});
