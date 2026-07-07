const env ='stag';
const configs = {
    stag :{
        baseUrl : '...',
        username : '',
        password :'',
    },
    uat :{

    },
};

export const config = configs [env]; //export môi trường đã chọn
//nghĩa là configs [env] => configs [stag]
//cách import 
//import { config } from ...
//config.baseUrl