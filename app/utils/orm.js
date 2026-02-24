import Error404 from "#app/core/errors/Error404.js";

export function createFindOrFailHelper(errorMessage){
	return async function(pk, options = {}){
		const res = await this.findByPk(pk, options);
	
		if(res === null){
			throw new Error404(errorMessage);
		}
	
		return res;
	}
}