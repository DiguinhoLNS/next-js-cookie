import clsx from "clsx"
import Link from "next/link"

export default function Page() {
    
    return(

        <>
            <div className={clsx('flex flex-col flex-1 justify-center items-center')}>
                <h1>Bem vindo!</h1>

                <Link href="/login">Ir para Login</Link>
                <Link href="/profile">Ir para Perfil</Link>
            </div>
        </>

    )

}