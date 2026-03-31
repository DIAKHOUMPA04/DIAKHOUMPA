// Script JavaScript pour Kareem Boutique

document.addEventListener('DOMContentLoaded', function() {
    const boutons = document.querySelectorAll('.ajouter-panier');
    const panierArticles = document.getElementById('panier-articles');
    const panierTotal = document.getElementById('panier-total');
    const panierLivraison = document.getElementById('panier-livraison');
    const panierTotalGeneral = document.getElementById('panier-total-general');
    const payementWave = document.getElementById('payement-wave');
    const messageCommande = document.getElementById('message-commande');
    const resumeCommande = document.getElementById('resume-commande');
    const boutonWhatsapp = document.getElementById('commander-whatsapp');
    const nomInput = document.getElementById('client-nom');
    const telephoneInput = document.getElementById('client-telephone');
    const villeInput = document.getElementById('client-ville');
    const adresseInput = document.getElementById('client-adresse');
    const noteInput = document.getElementById('client-note');
    const demandeProduit = document.getElementById('demande-produit');
    const demandeCouleur = document.getElementById('demande-couleur');
    const demandePointure = document.getElementById('demande-pointure');
    const demandeBudget = document.getElementById('demande-budget');
    const demandeDetails = document.getElementById('demande-details');
    const demandeWhatsapp = document.getElementById('demande-whatsapp');
    const demandeMessage = document.getElementById('demande-message');

    const fraisLivraison = 2000;
    let panierData = [];

    function afficherMessage(texte) {
        if (messageCommande) {
            messageCommande.textContent = texte;
        }
    }

    function afficherDemandeMessage(texte) {
        if (demandeMessage) {
            demandeMessage.textContent = texte;
        }
    }

    function formatPrix(prix) {
        return Number(prix).toLocaleString('fr-FR');
    }

    function calculerTotal() {
        return panierData.reduce((total, ligne) => total + (ligne.quantite * ligne.prix), 0);
    }

    function calculerTotalGeneral() {
        if (panierData.length === 0) {
            return 0;
        }
        return calculerTotal() + fraisLivraison;
    }

    function afficherPanier() {
        if (!panierArticles || !panierTotal) return;
        panierArticles.innerHTML = '';

        if (panierData.length === 0) {
            panierArticles.innerHTML = '<p>Votre panier est vide.</p>';
            panierTotal.textContent = '0';
            if (panierLivraison) panierLivraison.textContent = '0';
            if (panierTotalGeneral) panierTotalGeneral.textContent = '0';
            return;
        }

        panierData.forEach((ligne) => {
            const articleEl = document.createElement('p');
            articleEl.textContent = `${ligne.nom} - Couleur : ${ligne.couleur} - Pointure : ${ligne.pointure} - ${ligne.quantite} x ${formatPrix(ligne.prix)} FCFA`;
            panierArticles.appendChild(articleEl);
        });

        const sousTotal = calculerTotal();
        panierTotal.textContent = formatPrix(sousTotal);
        if (panierLivraison) panierLivraison.textContent = formatPrix(fraisLivraison);
        if (panierTotalGeneral) panierTotalGeneral.textContent = formatPrix(calculerTotalGeneral());
    }

    boutons.forEach((bouton) => {
        bouton.addEventListener('click', function(e) {
            e.stopPropagation();
            const produitEl = this.closest('.produit');
            const nom = produitEl.dataset.nom;
            const prix = Number(produitEl.dataset.prix);
            const couleur = produitEl.querySelector('.choix-couleur')?.value || 'Standard';
            const pointure = produitEl.querySelector('.choix-pointure')?.value || '42';

            const trouv = panierData.find((item) => item.nom === nom && item.couleur === couleur && item.pointure === pointure);

            if (trouv) {
                trouv.quantite += 1;
            } else {
                panierData.push({ nom, prix, couleur, pointure, quantite: 1 });
            }

            afficherPanier();
            afficherMessage(`Ajouté au panier : ${nom}, couleur ${couleur}, pointure ${pointure}.`);
        });
    });

    if (demandeWhatsapp) {
        demandeWhatsapp.addEventListener('click', function() {
            const produit = demandeProduit?.value.trim() || 'Non précisé';
            const couleur = demandeCouleur?.value.trim() || 'Non précisée';
            const pointure = demandePointure?.value.trim() || 'Non précisée';
            const budget = demandeBudget?.value.trim() || 'Non précisé';
            const details = demandeDetails?.value.trim() || '';

            if (produit === 'Non précisé' && !details) {
                afficherDemandeMessage('Décrivez au moins le modèle ou le besoin recherché avant l’envoi.');
                return;
            }

            const message = `Bonjour Kareem Boutique, je ne trouve pas encore mon choix sur le site. Je cherche : ${produit}. Couleur : ${couleur}. Pointure : ${pointure}. Budget : ${budget}. Détails : ${details || 'Aucun détail supplémentaire'}. Je peux aussi envoyer une photo du modèle.`;
            window.open(`https://wa.me/221785373369?text=${encodeURIComponent(message)}`, '_blank');
            afficherDemandeMessage('Votre demande personnalisée est prête à être envoyée sur WhatsApp.');
        });
    }

    const btnValider = document.getElementById('valider-commande');
    if (btnValider) {
        btnValider.addEventListener('click', function() {
            if (panierData.length === 0) {
                afficherMessage('Votre panier est vide. Ajoutez au moins un produit avant de valider la commande.');
                return;
            }

            const nom = nomInput?.value.trim() || '';
            const telephone = telephoneInput?.value.trim() || '';
            const ville = villeInput?.value.trim() || '';
            const adresse = adresseInput?.value.trim() || '';
            const note = noteInput?.value.trim() || 'Aucune précision';

            if (!nom || !telephone || !ville || !adresse) {
                afficherMessage('Veuillez remplir votre nom, téléphone, ville et adresse avant de valider la commande.');
                return;
            }

            const sousTotal = calculerTotal();
            const totalGeneral = calculerTotalGeneral();
            const details = panierData
                .map((ligne) => `${ligne.nom} (${ligne.couleur}, pointure ${ligne.pointure}) x ${ligne.quantite}`)
                .join(', ');

            if (resumeCommande) {
                resumeCommande.innerHTML = `
                    <h3>Résumé de commande</h3>
                    <p><strong>Client :</strong> ${nom}</p>
                    <p><strong>Téléphone :</strong> ${telephone}</p>
                    <p><strong>Ville :</strong> ${ville}</p>
                    <p><strong>Adresse :</strong> ${adresse}</p>
                    <p><strong>Articles :</strong> ${details}</p>
                    <p><strong>Note :</strong> ${note}</p>
                    <p><strong>Sous-total :</strong> ${formatPrix(sousTotal)} FCFA</p>
                    <p><strong>Livraison :</strong> ${formatPrix(fraisLivraison)} FCFA</p>
                    <p><strong>Total général :</strong> ${formatPrix(totalGeneral)} FCFA</p>
                `;
            }

            if (payementWave) {
                payementWave.style.display = 'block';
            }

            if (boutonWhatsapp) {
                const message = `Bonjour Kareem Boutique, je souhaite commander : ${details}. Nom : ${nom}. Téléphone : ${telephone}. Ville : ${ville}. Adresse : ${adresse}. Note : ${note}. Sous-total : ${formatPrix(sousTotal)} FCFA. Livraison : ${formatPrix(fraisLivraison)} FCFA. Total général : ${formatPrix(totalGeneral)} FCFA.`;
                boutonWhatsapp.href = `https://wa.me/221785373369?text=${encodeURIComponent(message)}`;
                boutonWhatsapp.style.display = 'inline-block';
            }

            afficherMessage('Commande validée avec succès. Vous pouvez maintenant payer avec Wave ou envoyer votre commande sur WhatsApp.');
        });
    }
});