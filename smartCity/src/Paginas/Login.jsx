import estilo from './Login.module.css';
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schemaLogin = z.object({
    nome: z.string()
        .trim()
        .min(3, "O nome deve ter pelo menos 3 caracteres")
        .max(50, "O nome deve ter no máximo 10 caracteres")
        .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas letras e espaços são permitidos")
        .refine((val) => val.trim().split(/\s+/).length >= 2, {
        }),

    senha: z.string()
        .min(6, "A senha deve ter pelo menos 6 caracteres")
        .max(20, "A senha deve ter no máximo 20 caracteres")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 
        ),
});

export function Login() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schemaLogin),
        mode: "onChange", // valida enquanto digita (melhor UX)
    });

    // Função executada ao enviar o formulário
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
                <label htmlFor="nome">Nome completo:</label>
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
                    autoComplete="current-password"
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