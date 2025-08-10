import { useRef, useState, type FC, type JSX } from "react";
import type { IUser, UserActionFunc } from "./UserList";
import './User.css';

interface IProps {
    person: IUser;
    index: number;
    handleUserAction: UserActionFunc;
}

const User: FC<IProps> = ({ person: 
    { 
        address: { city, street, suite }, 
        email, 
        name 
    }, 
    index, handleUserAction }): JSX.Element => {
    const [isEdit, setIsEdit] = useState<boolean>(false);

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const cityRef = useRef<HTMLInputElement>(null);
    const streetRef = useRef<HTMLInputElement>(null);
    const suiteRef = useRef<HTMLInputElement>(null);

    return (
        <div className="user-card">
            <div className="user-card-body">
                {isEdit ? (
                    <>
                        <input className="form-control my-2" ref={nameRef} type="text" defaultValue={name} />
                        <input className="form-control my-2" ref={emailRef} type="text" defaultValue={email} />
                        <input className="form-control my-2" ref={cityRef} type="text" defaultValue={city} />
                        <input className="form-control my-2" ref={streetRef} type="text" defaultValue={street} />
                        <input className="form-control my-2" ref={suiteRef} type="text" defaultValue={suite} />
                        <button className="btn btn-success" onClick={() => {
                            handleUserAction("edit", index, {
                                name: nameRef.current!.value,
                                email: emailRef.current!.value,
                                address: {
                                    city: cityRef.current!.value,
                                    street: streetRef.current!.value,
                                    suite: suiteRef.current!.value
                                },
                            });
                            setIsEdit(false);
                        }
                        }
                        >
                            Save
                        </button>
                    </>
                ) : (
                    <div className="user-details">
                        <p>Name: {name}</p>
                        <p>Email: {email}</p>
                        <p>
                            Address: City: {city}, Street:{street}, Suit: {suite}
                        </p>
                        <div className="d-flex justify-content-center">
                            <button className="btn btn-warning mx-3" onClick={() => setIsEdit(true)}>Edit</button>
                            <button className="btn btn-danger mx-3" onClick={() => handleUserAction("delete", index)}>Delete</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default User;