import estilo from './Login.module.css';
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schemaLogin = z.object({
    nome: z.string()
        .trim()
        .min(3, "O nome deve ter pelo menos 3 caracteres")
        .max(6, "O nome deve ter no máximo 6 caracteres"),

    senha: z.string()
        .min(1, "A senha deve ter pelo menos 6 caracteres")
        .max(5, "A senha deve ter no máximo 20 caracteres")
        
});

export function Login() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schemaLogin),
        mode: "onChange", 
    });


    function enviarDados(data) {
        console.log("Login realizado com sucesso!", data);
   

        navigate("/inicial");
    }

    return (
        <section className={estilo.container}>
            <form 
                className={estilo.formulario} 
                onSubmit={handleSubmit(enviarDados)} 
                noValidate
            >

                <h2 className={estilo.titulo}>Acesso ao Sistema</h2>
                <h2 className={estilo.subtitulo}>Preencha seus dados para entrar:</h2>

                {/* Campo Nome */}
                <label htmlFor="nome">Nome:</label>
                <input
                    id="nome"
                    type="text"
                    placeholder="Nome de Usuario"
                    autoComplete="name"
                    autoFocus
                    {...register("nome")}
                    className={errors.nome ? estilo.inputErro : ""}
                />
                {errors.nome && <p className={estilo.erro}>{errors.nome.message}</p>}

                {/* Campo Senha */}
                <label htmlFor="senha">Senha:</label>
                <input
                    id="senha"
                    type="password"
                    placeholder="Digite sua senha "
                    {...register("senha")}
                    className={errors.senha ? estilo.inputErro : ""}
                />
                {errors.senha && <p className={estilo.erro}>{errors.senha.message}</p>}


                <button
                    type="submit"
                    className={estilo.botao}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Entrando..." : "Entrar"}
                </button>

            </form>
        </section>
    );
}