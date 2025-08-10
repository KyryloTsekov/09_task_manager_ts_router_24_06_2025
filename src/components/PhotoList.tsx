import axios from "axios";
import { useEffect, useState } from "react"
import Photo from "./Photo";
import { v4 as uuidv4 } from 'uuid';

export interface IPhoto {
    title: string;
}



const PhotoList = () => {
    const [photos, setPhotos] = useState<IPhoto[]>([]);
    const [searchPhoto, setSearchPhoto] = useState<string>('');
    const [newPhoto, setNewPhoto] = useState<string>('');



    useEffect(() => {
        const getPhotos = async () => {
            try {
                const data: IPhoto[] = (await axios.get('https://jsonplaceholder.typicode.com/photos')).data;
                setPhotos(
                    data.map(({title}) => ({ title }))
                );
            } catch (error) {
                console.log(error);
            }
        }

        getPhotos();
    }, [])



    return (
        <div>
            <h1 className="my-4">Photo List</h1>
            <div className="my-3 input-group">
                <input
                    className="form-control"
                    type="text"
                    value={newPhoto}
                    onChange={e => setNewPhoto(e.target.value)} />
                <button
                    className="btn btn-primary"
                    onClick={() => {
                        if (newPhoto) {
                            setPhotos([...photos, { title: newPhoto }]);
                            setNewPhoto('');
                        }
                    }}
                >Add Photo</button>
            </div>
            <div className="my-3">
                <input
                    className="form-control"
                    type="text"
                    value={searchPhoto}
                    onChange={e => setSearchPhoto(e.target.value)}
                    placeholder="search photo"
                />
            </div>
            <div>
                {photos.filter(({ title }) => title.toLowerCase().includes(searchPhoto.toLowerCase())).map(e => (
                    <Photo key={uuidv4()} picture={e} />
                ))}
            </div>
        </div>
    );
};

export default PhotoList