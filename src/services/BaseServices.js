import requests from "./httpService";

const BaseServices = {
  savePrompt: async (body) => {
    return requests.post('/ai/savePrompt', body);
  },
  askAi: async (body) => {
    return requests.post('/ai/askAi', body);
  },
}
export default BaseServices;
