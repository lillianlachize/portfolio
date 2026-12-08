document.addEventListener('DOMContentLoaded', function() {

            /* =========================================
               1. LOGIQUE DE LA CALCULATRICE
               ========================================= */
            const ecran = document.querySelector('.ecran');
            const MAX_CARACTERES = 14; // limite pour que l'écran ne déborde pas
            document.querySelectorAll('table.calculatrice td').forEach(touche => {
                touche.addEventListener('click', function() {
                    if (this.classList.contains('ecran')) return;
                    const val = this.innerText;
                    
                    if (this.classList.contains('egal')) {
                        try {
                            const resultat = eval(ecran.innerText.replace(/×/g, '*').replace(/÷/g, '/'));
                            if (!Number.isFinite(resultat)) throw new Error('invalide');
                            // arrondi pour éviter les très longs nombres (ex : 0.1+0.2)
                            let texte = String(parseFloat(resultat.toPrecision(10)));
                            ecran.innerText = texte.length > MAX_CARACTERES ? resultat.toExponential(6) : texte;
                        }
                        catch { ecran.innerText = "Erreur"; }
                    } 
                    else if (val === '←') {
                        ecran.innerText = ecran.innerText.slice(0, -1) || '0';
                    } 
                    else if(val == 'c') {
                        ecran.innerText = '0';
                    }
                    else {
                        if (ecran.innerText.length >= MAX_CARACTERES && ecran.innerText !== 'Erreur') return;
                        ecran.innerText = (ecran.innerText === '0' || ecran.innerText === 'Erreur') ? val : ecran.innerText + val;
                    }
                });
            });

});
