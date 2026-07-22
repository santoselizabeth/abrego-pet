document.addEventListener('DOMContentLoaded', () => {
    const contato = document.querySelector('.contato-form');
    const nome = document.querySelector('#nome');
    const pet = document.querySelector('#pet');
    const mensagem = document.querySelector('#mensagem');

    contato.addEventListener('submit', async (e) => {
        e.preventDefault(); 

        const submitBtn = contato.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerText = 'Agendando...';

        const nomeTutor = nome.value.trim();
        const nomedoPet = pet.value.trim();
        const mensagemRecebida = mensagem.value.trim();

        const dadosAgendamento = {
            tutor: nomeTutor,
            pet: nomedoPet,
            mensagem: mensagemRecebida,
        };

        try {
            await fetch('http://localhost:3000/agendamentos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }, 
                body: JSON.stringify(dadosAgendamento)
            });
            console.log('Dados enviados com sucesso para a API!');
        } catch (error) {
            console.error('Erro ao enviar dados para a API:', error);
        }

        const mensajeFormatada = `Olá, Nayelle, tudo bem? 
        Chamo-me ${nomeTutor} e gostaria de agendar um momento de cuidado para o(a) ${nomedoPet}. 

        O que precisamos:
        ${mensagemRecebida}.

        Consegue verificar os seus horários disponíveis para nós?`;
        
        const mensagemProntaParaLink = encodeURIComponent(mensajeFormatada);
        const urlWhatsapp = `https://wa.me/5583996222088?text=${mensagemProntaParaLink}`;
        
        window.open(urlWhatsapp, '_blank');
        contato.reset();

        submitBtn.disabled = false;
        submitBtn.innerText = 'Agendar Horário';
    });
});