import { message } from "antd";

export const handleResponse = (response) => {

  if (response?.status === 202) message.loading({ content: response.data.error, duration: 2 });
  else if (response?.response?.status === 500) message.error(response?.message);
  else if (response?.response?.status === 400) message.error(response?.response?.data?.message);
  else if (response?.response?.status === 429) message.error(response?.response?.data?.message);
  else if (response?.response?.status === 401) {
    message.error("You are not authorized for the action.");

  } else if (response?.status === 200 || response?.success === true) {
    
    message.success(response?.message); 
    return response?.data;
  }
  else {
    console.log("⚠️ Unhandled response:", response);
    message.error("Something went wrong. Please contact server admin.");
    return false;
  }
  return false;
};

