interface CrewAboutUs {
    name: string;
    role:string;
    img:string;
}

export default function CrewAboutus( {name, role,img}: CrewAboutUs ) {
    return (
        <div className="flex ">
            <div className='profile-balloon'>
                <img
                    src={`/Photos-uploads/${img}`}
                    className="  w-[40%] rounded-[2rem] h-auto"
                /> 
            </div>
            <div className="grid grid-row lg:grid-cols-1">
            <p className="text-white py-14 pt-12 pl-4 lg:pl-4 lg:py-14 lg:pt-12 text-lg uppercase font-bold font-poppins">{name} </p>
            <p className="text-white text-sm pl-4 -mt-16 lg:-mt-20 lg:text-sm  font-poppins">{role} </p>
            </div>

        </div>

    )
}