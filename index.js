import 'dotenv/config'
import registerRoutes from '#app/router.js';
import '#app/global/sequelize.js'
import '#app/models/index.js'
import express from 'express';
import initKernel from '#app/kernel.js';
import { APP_PORT } from '#app/config/app.js';
import { IMAGES_UPLOADED_DIR, IMAGES_PUBLIC_URL } from '#app/config/images.js';

const app = express();
initKernel(app);

const server = app.listen(APP_PORT);

/*app.use(IMAGES_PUBLIC_URL, express.static(IMAGES_UPLOADED_DIR))*/

app.use(IMAGES_PUBLIC_URL, express.static(IMAGES_UPLOADED_DIR, {
	maxAge: '1d'
}))	

registerRoutes(app, server);

app.use(function(_, response){
	response.status(404).json('Url not found');
});

console.log('Server is active now');