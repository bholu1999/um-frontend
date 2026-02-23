import { Input, Button } from "@material-tailwind/react";
import { toast } from 'react-toastify';
const Admin = () => {
  return (
    <>
      <div>Admin</div>
      <form className="flex flex-col gap-4 md:mt-12">
        <div className="w-72">
          <Input label="Username" />
          <p className="mt-2 text-sm text-red-600 dark:text-red-500">
            <span className="font-medium">Oops!</span> Username already taken!
          </p>
        </div>
        <Button type="submit" size="lg" color="gray" onClick={toast.error("Hello")}>
          continue
        </Button>
      </form>
    </>
  );
};

export default Admin;
