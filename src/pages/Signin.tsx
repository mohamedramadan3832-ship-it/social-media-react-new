import { addToast, Alert, Button, Input, } from "@heroui/react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useContext, useState } from "react";
import { useForm, } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { schema } from "../schemas/signinschema";
import { authContext } from "../contexts/authContext";



export default function Signin() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { setIsAuthenticated } = useContext(authContext)




  const { handleSubmit, register, formState: { errors } } = useForm(
    {
      defaultValues: {
        email: "mohamed.ramadan3330@gmail.com",
        password: "Mohamed123*",
      },
      resolver: zodResolver(schema)
    }
  );

  function handleSignIn(data: any) {
    setIsLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        localStorage.setItem("token", res.data.data.token);
        setSuccessMessage(res.data.message);
        setIsAuthenticated(true)
        addToast({
          title: "success",
          description: <p className="capitalize">{res.data.message}</p>,
          color: "success",
        });
      })
      .catch((err) => {

        if (err.response) {
          setErrorMessage(err.response.data.message);
          addToast({
            title: "error",
            description: <p className="capitalize">{err.response.data.message}</p>,
            color: "danger",
          })
        }
        else {
          // setErrorMessage(err.message);
          addToast({
            title: "error",
            description: <p className="capitalize">{err.message}</p>,
            color: "danger",
          })
        }
      })
      .finally(() => {
        setIsLoading(false);
      })

  }
  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Sign in</h1>

      <form onSubmit={handleSubmit(handleSignIn)} className="grid gap-6 ">
        <Input label="Email"
          labelPlacement="outside-top"
          type="email"
          isRequired
          validationBehavior="aria" placeholder="youremail@example.com"
          {...register("email")}
          isInvalid={!!errors.email?.message
          }
          errorMessage={errors.email?.message}

        />
        <Input label="Password"
          labelPlacement="outside-top"
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior="aria"
          placeholder="*********" endContent={
            <button
              aria-label="toggle password visibility"
              className="focus:outline-solid outline-transparent"
              type="button"
              onClick={toggleVisibility}
            >
              {isVisible ? (
                <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>}
          {...register("password")}
          isInvalid={!!errors.password?.message
          }
          errorMessage={errors.password?.message}
        />

        <Button isLoading={isLoading} type="submit" color="primary"> Sign in</Button>
        {successMessage &&
          <Alert color="success"
            title={successMessage}
            hideIcon classNames={{ "title": "capitalize" }} />}
        {errorMessage &&
          <Alert color="danger"
            title={errorMessage}
            hideIcon classNames={{ "title": "capitalize" }} />}


      </form>
    </div>
  )
}

