export function tryRealIntOrDefault(someVal, defaultVal){
	if(
		typeof someVal === 'number' || 
		( typeof someVal === 'string' && /^[1-9]+\d*$/.test(someVal) )
	){
		return parseInt(someVal);
	}

	return defaultVal;
}