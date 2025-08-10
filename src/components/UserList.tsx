import { useState, useEffect, type FC, useRef } from "react";
import User from "./User";
import './UserList.css';
import { v4 } from "uuid";

export interface IUser {
    name: string,
    email: string,
    address: {
        city: string;
        street: string;
        suite: string;
    }
}

export type UserAction = 'add' | 'edit' | 'delete';

export type UserActionFunc = (action: UserAction, index?: number | null, value?: IUser | null) => void

const UserList: FC = () => {
    const [users, setUsers] = useState<IUser[]>([]);
    // const [newUser, setNewUser] = useState<IUser | undefined>(undefined)
    const [searchInputValue, setSearchInputValue] = useState('');

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const cityRef = useRef<HTMLInputElement>(null);
    const streetRef = useRef<HTMLInputElement>(null);
    const suitRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await res.json() as IUser[];
                setUsers(
                    data.map(({address, email, name}) => {
                            return { name, email, address}
                        }));
                console.log(users);
            } catch (error) {
                console.log(error);
            }
        };
        fetchUsers();
    }, []);

    // const handleUserAction = (action: UserAction, index: number | undefined, value: IUser | undefined) => {
    const handleUserAction: UserActionFunc = (action, index = null, value = null) => {
        const usersCopy = [...users];

        // ! - когда уверены, что значение перед восклицательным знаком не falsy (null, undefined)
        // ? - когда подходят и falsy варианты, и остальные
        switch (action) {
            case "add":
                usersCopy.push({
                    name: nameRef.current!.value,
                    email: emailRef.current!.value,
                    address: {
                        city: cityRef.current!.value,
                        street: streetRef.current!.value,
                        suite: suitRef.current!.value
                    }
                })
                break;
            case "edit":
                usersCopy[index!].name = value!.name;
                usersCopy[index!].email = value!.email;
                usersCopy[index!].address = value!.address;
                break;
            case "delete":
                usersCopy.splice(index!, 1);
                break;
        }

        setUsers(usersCopy);
    }

    return (
        <div className="user-container">
            <h1 className="user-title">User List</h1>
            <div className="user-input-group">
                <input
                    // value={newUser?.name}
                    // onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} 
                    ref={nameRef}
                    type="text"
                    className="user-form-input"
                />
                <input
                    ref={emailRef}
                    type="text"
                    className="user-form-input"
                />
                <input
                    ref={cityRef}
                    type="text"
                    className="user-form-input"
                />
                <input
                    ref={streetRef}
                    type="text"
                    className="user-form-input"
                />
                <input
                    ref={suitRef}
                    type="text"
                    className="user-form-input"
                />
                <button
                className="user-form-button"
                onClick={() => {
                    handleUserAction("add");
                    nameRef.current!.value = 
                    emailRef.current!.value =
                    cityRef.current!.value =
                    streetRef.current!.value =
                    "";
                }}
                >Add user</button>
            </div>
            <div>
                {/* Контролируемый input */}
                <input 
                className="form-control mb-3" 
                type="text" 
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                placeholder="Enter name of the searched user"
                />

            </div>
            <div>
                {users.filter(({name}) => name.toLowerCase().includes(searchInputValue.toLowerCase())).map((e, i) => (
                    <User
                        key={v4()}
                        person={e}
                        index={i}
                        handleUserAction={handleUserAction}
                    />
                ))}
            </div>
        </div>
    );
};

export default UserList;
