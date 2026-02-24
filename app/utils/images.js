import { IMAGES_MAX_FILE_SIZE, IMAGES_MAX_FILES, IMAGES_TMP_DIR } from "#app/config/images.js";
import multer, { MulterError } from 'multer'
import { unlinkSync } from 'fs'

const uploadHelper = multer({ 
	dest: IMAGES_TMP_DIR, 
	limits: {
		files: IMAGES_MAX_FILES,
		fileSize: IMAGES_MAX_FILE_SIZE
	}
})

export function makeUploadMiddleware(fieldName, allowed, maxFiles = undefined){
	const multerMiddleware = uploadHelper.array(fieldName, maxFiles);

	return function(request, response, next){
		multerMiddleware(request, response, function (e) {
			if (e instanceof MulterError) {
				response.status(422).json([
					[ fieldName, 'upload', [ e.message ] ]
				]);
			}
			else if(e){
				response.status(500).json('Some upload error');
			}
			else{
				// очистка временных файлов отключена, не хочу на вашем компе запускать функцию unlink)
				/* response.on('close', function(){
					for(let file of request.files){
						unlinkSync(file.path);
					}
				}) */
				
				if(request.files){
					for(let file of request.files){
						if(file.fieldname === fieldName && !allowed.includes(file.mimetype)){
							response.status(422).json([
								[ fieldName, 'upload', [ `${file.mimetype} is not allowed` ] ]
							]);
							return;
						}
					}
				}

				next()
			}
	  })
	}
}
