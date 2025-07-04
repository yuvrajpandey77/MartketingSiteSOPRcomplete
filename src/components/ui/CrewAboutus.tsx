interface CrewAboutUs {
    name: string;
    role:string;
    img:string;
}

export default function CrewAboutus( {name, role,img}: CrewAboutUs ) {
    return (
        <div className="flex">
            <div className='profile-balloon'>
                <img
                    src={`/Photos-uploads/${img}`}
                    className="w-[40%] rounded-[2rem]  h-auto"
                />
            </div>
            <div className="grid grid-cols-1">
            <p className="text-white pl-4 py-14 pt-12 text-lg uppercase font-bold font-poppins">{name} </p>
            <p className="text-white pl-4 -mt-20 text-sm  font-poppins">{role} </p>
            </div>

        </div>

    )
}