import { getMasterclasses } from "../screens/hooks/useMasteclass";

  const useGetClasses = async () => {
    try {
      const data = await getMasterclasses();
      return data; 
    } catch (err: any) {
      return err; 
    } 
  };

  export default useGetClasses; 