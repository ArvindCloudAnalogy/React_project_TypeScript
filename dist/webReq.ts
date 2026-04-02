import axios, {AxiosResponse} from "axios";

interface Todo{
    userId :number;
    id:number;
    title:string;
    completed:boolean;
}


const fetchData = async ()=>{
    try {
        const res : AxiosResponse<Todo> = await axios.get("http")
    } catch (error:any) {
        if(axios.isAxiosError(error)){
            console.log(error.response?.status);
            
        }
        
    }
}



