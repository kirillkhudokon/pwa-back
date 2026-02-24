import Router from "./core/router.js";
import auth from "./middleware/auth.js";

import check from "./controllers/auth/check.js";
import login from "./controllers/auth/login.js";

import postsAll from "./controllers/posts/all.js";
import postCreate from "./controllers/posts/create.js";
import postOne from "./controllers/posts/one.js";
import postByUrl from "./controllers/posts/byUrl.js";
import postsByUser from "./controllers/posts/byUser.js";
import postRemove from "./controllers/posts/remove.js";
import postUpdate from "./controllers/posts/update.js";
import postUserFavorite from "./controllers/posts/favorite.js";

import imagesAll from "./controllers/images/all.js";
import imagesUpload from "./controllers/images/upload.js";
import { makeUploadMiddleware } from "./utils/images.js";
import imagesOne from "./controllers/images/one.js";
import imagesRemove from "./controllers/images/remove.js";

import commentsAll from "./controllers/comments/all.js";
import createComment from "./controllers/comments/create.js";
import commentsRemove from "./controllers/comments/remove.js";
import pushPublicKey from "./controllers/push/publicKey.js";
import pushSubscribe from "./controllers/push/subscribe.js";
import pushUnsubscribe from "./controllers/push/unsubscribe.js";

export default function registerRoutes(app){
	const router = new Router(app);

	router.get('/auth/check', check);
	router.post('/auth/login', login);

	router.get('/posts', postsAll);
	router.get('/posts/my', postsByUser, [ auth ]);
	router.get('/posts/favorite', postUserFavorite, [ auth ]);
	router.get('/posts/:id', postOne);
	router.get('/posts/byurl/:url', postByUrl);
	router.post('/posts', postCreate, [ auth ]);
	router.delete('/posts/:id', postRemove, [ auth ]);
	router.put('/posts/:id', postUpdate, [ auth ]);
	
	router.get('/images/:item/:id', imagesAll);
	router.post('/images/:item/:id', imagesUpload, [ 
		auth, 
		makeUploadMiddleware('image[]', [ 'image/jpeg', 'image/png' ])
	]);
	router.get('/images/:id', imagesOne);
	router.delete('/images/:id', imagesRemove, [ auth ]);

	router.get('/comments/:item/:id', commentsAll);
	router.post('/comments/:item/:id', createComment, [ auth ]);
	router.delete('/comments/:id', commentsRemove, [ auth ]);

	router.get('/push/public-key', pushPublicKey);
	router.post('/push/subscribe', pushSubscribe, [ auth ]);
	router.delete('/push/subscribe', pushUnsubscribe, [ auth ]);
};