
import BaseServices from "@/services/BaseServices";
import { handleResponse } from '@/helpers/api/utils';


const useBaseHandler = () => {  

    const askAi = async (data) => {
        try {
            const res = await BaseServices.askAi(data);     
            return handleResponse(res);
        } catch (err) {
            return handleResponse(err);
        }
    };

    const savePrompt = async (data) => {
        try {
            const res = await BaseServices.savePrompt(data);     
            return handleResponse(res);
        } catch (err) {
            return handleResponse(err);
        }
    };
  


  
    return {
    askAi,
    savePrompt

    };
};
export default useBaseHandler;
