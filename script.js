function filtrar(categoria) {
            // 1. Pega todos os elementos que têm a classe "card"
            const todosCards = document.getElementsByClassName('card');

            // 2. Passa por cada card, um por um
            for (let i = 0; i < todosCards.length; i++) {
                let card = todosCards[i];

                // 3. Lógica: Se clicou em "tudo", mostra todos.
                if (categoria === 'tudo') {
                    card.style.display = "flex"; 
                } 
                // 4. Se o card tiver a classe da categoria clicada, mostra. Senão, esconde.
                else if (card.classList.contains(categoria)) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            }
        }