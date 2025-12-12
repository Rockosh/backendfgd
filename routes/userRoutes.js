import express from 'express';
import { loginUser, registerUser} from '../controllers/userController.js';

const router  = express.Router();

router.post("/register/",registerUser);
router.post("/login/",loginUser);

export default router;

// router.get('/all', getUsers);
// router.get('/:id', getUserById);
// router.post('/', createUser);
// router.put('/:id', updateUser);
// router.delete('/:id', deleteUser);
