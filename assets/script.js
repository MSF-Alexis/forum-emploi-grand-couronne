const dummyData = [
  {
    id: 1,
    name: "Work Up",
    description: "Le Work Up est une structure de la ville de Grand-Couronne dédiée à l'emploi, l'insertion et la formation pour tous les publics.",
    imgUrl: "https://grand-couronne.fr/wp-content/uploads/2025/04/actualite-work-up.jpg",
    type: "job",
    url: "https://grand-couronne.fr/work-up/"
  },
  {
    id: 2,
    name: "APRE",
    description: "L'APRE est une aide personnalisée destinée à soutenir les bénéficiaires du RSA dans leur reprise d'activité professionnelle.",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToNk3bkXpiVs_50xv0RjTn1x4b91me1mHYyg&s",
    type: "job",
    url: "https://apreservices.be/"
  },
  {
    id: 3,
    name: "Mission locale",
    description: "La Mission locale accompagne les jeunes de 16 à 25 ans vers l'emploi, la formation, le logement et l'autonomie sur l'agglomération rouennaise.",
    imgUrl: "https://missionlocalerouen.fr/wp-content/uploads/2019/07/logonl-e1564135649267.png",
    type: "job",
    url: "https://missionlocalerouen.fr"
  },
  {
    id: 4,
    name: "Cap Emploi Rouen Dieppe",
    description: "Cap Emploi Rouen Dieppe accompagne les personnes en situation de handicap vers l'emploi et le maintien dans l'emploi.",
    imgUrl: "https://media.licdn.com/dms/image/v2/C560BAQH-ttzhBRCYDA/company-logo_200_200/company-logo_200_200/0/1630564708921?e=2147483647&v=beta&t=t2XtrEXfQlZTERTbvkeXm1C--_XH4MZjlynzNZs5CTM",
    type: "job",
    url: "https://www.capemploi-76rouen.com/"
  },
  {
    id: 5,
    name: "France Travail",
    description: "France Travail est le service public de l'emploi qui conseille les demandeurs d'emploi et les entreprises, et propose des offres et des formations.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/fr/thumb/8/8d/France-travail-2023.svg/1280px-France-travail-2023.svg.png",
    type: "job",
    url: "https://www.francetravail.fr/accueil/"
  },
  {
    id: 6,
    name: "Saipol Avril",
    description: "Saipol, filiale du groupe Avril, est spécialisée dans la transformation des graines oléagineuses et les biocarburants.",
    imgUrl: "https://www.saipol.com/themes/saipol/assets/images/logos/saipol-avril.png",
    type: "job",
    url: "https://www.saipol.com"
  },
  {
    id: 7,
    name: "La Cravate solidaire",
    description: "La Cravate solidaire aide les candidats à soigner leur image professionnelle et à préparer leurs entretiens pour faciliter leur accès à l'emploi.",
    imgUrl: "https://lacravatesolidaire.org/static/assets/news/logo-general---couleur.png",
    type: "job",
    url: "https://www.lacravatesolidaire.org"
  },
  {
    id: 8,
    name: "AFTRAL - ISTELI - EPT",
    description: "AFTRAL et ses écoles ISTELI et EPT forment aux métiers du transport, de la logistique et de la supply chain, du CAP au bac+5.",
    imgUrl: "https://www.aftral.com/app/uploads/2025/07/logo-aftral-digital.png",
    type: "formation",
    url: "https://www.aftral.com"
  },
  {
    id: 9,
    name: "Crit Intérim",
    description: "Crit est un réseau d'agences d'intérim qui propose des missions temporaires et des recrutements CDD/CDI dans de nombreux secteurs.",
    imgUrl: "https://www.pagesjaunes.fr/media/agc/e0/f6/2d/00/00/16/00/0f/0d/6c/6762e0f62d000016000f0d6c/6762e0f82d000089620f0d79.jpg",
    type: "job",
    url: "https://www.crit-job.com"
  },
  {
    id: 10,
    name: "AFPA Rouen Le Madrillet",
    description: "Le centre AFPA de Rouen Le Madrillet propose des formations qualifiantes pour adultes dans de nombreux métiers.",
    imgUrl: "https://media.aladom.fr/img/content/agencytype/1.jpg",
    type: "formation",
    url: "https://www.afpa.fr/centre/centre-de-rouen-le-madrillet"
  },
  {
    id: 11,
    name: "AMAPA/AVEC",
    description: "AMAPA/AVEC est un acteur de l'aide et des soins à domicile pour les personnes âgées ou en situation de handicap.",
    imgUrl: "https://images.prismic.io/avec/NWIyMWQ0M2EtNzVkZC00ODQ2LTkwOTEtMmNiMWZjOTU3NjMx_ban_in_avec_amapa-1.png?auto=compress,format&rect=187,0,1163,768&w=530&h=350",
    type: "job",
    url: "https://www.google.com/search?sca_esv=44ea38d9bdd60463&sxsrf=ANbL-n6m3S11p2gf69btwD4sZkstjqy5hw:1770301203854&q=AMAPA/AVEC&source=lnms&fbs=ADc_l-bpk8W4E-qsVlOvbGJcDwpnHC5OJXXTJvmMu2n9YYx-G_pfw24wg8jEi34E91xBhp9HMsdiPSn3Aed4tqflvNqWooQ060yo-InGAYaymwd1xNp0UB5rf1OvsmxNuMY84AmUNGfM1n1QN7ay-k2-AKHx-RLTjtcDemV_Kf3nn_5I6SR1UZRbpJ6AjuugK_A_PXDcTv6Jv-NHrwlos2t1vZliY9vaOw&sa=X&ved=2ahUKEwjhw5rzxcKSAxWyVKQEHSQXD14Q0pQJegQIChAB&biw=1920&bih=945&dpr=2"
  },
  {
    id: 12,
    name: "GEIQ AD76",
    description: "Le GEIQ AD 76 regroupe des employeurs de l'aide à domicile en Seine-Maritime et recrute en alternance pour favoriser l'insertion durable.",
    imgUrl: "https://www.fondamenti.fr/assets/img/portfolios/bloc-marque-lesgeiq.png",
    type: "job",
    url: "https://www.lesgeiq.fr/trouver-un-geiq/geiq-aide-domicile-associatif-76"
  },
  {
    id: 13,
    name: "Révèle-toi",
    description: "Révèle-toi accompagne les personnes dans leur projet professionnel via des ateliers de confiance en soi et de remobilisation.",
    imgUrl: "",
    type: "formation",
    url: ""
  },
  {
    id: 14,
    name: "CDG76",
    description: "Le Centre de Gestion 76 accompagne les collectivités territoriales de Seine-Maritime dans la gestion RH et le recrutement.",
    imgUrl: "https://www.cdg76.fr/wp-content/uploads/2022/07/logo-cdg-76-centre-de-gestion-fonction-publique-territoriale.svg",
    type: "job",
    url: "https://www.cdg76.fr"
  },
  {
    id: 15,
    name: "Ergalis médical Rouen",
    description: "Ergalis Médical Rouen est une agence spécialisée dans l'intérim et le recrutement de professionnels de santé.",
    imgUrl: "https://www.ergalis.fr/wp-content/uploads/2024/09/ergalis-logo-09-2024-opti.png",
    type: "job",
    url: "https://www.ergalis.fr"
  },
  {
    id: 16,
    name: "SOS Intérim",
    description: "SOS Intérim propose des missions d'intérim et des recrutements durables dans l'industrie, le BTP, la logistique et le tertiaire.",
    imgUrl: "https://www.sos-interim.fr/wp-content/uploads/2025/08/LOGO_SOS_2025_W.png",
    type: "job",
    url: "https://www.sos-interim.fr"
  },
  {
    id: 17,
    name: "Vitalliance",
    description: "Vitalliance est une entreprise de services à la personne spécialisée dans l'aide à domicile pour personnes âgées et handicapées.",
    imgUrl: "https://www.vitalliance.fr/assets/logo-vitalliance-512x512-09fc2a7ce234ecab3c164c5cfeb22521feacbcd96fa027f2179957b399c7905d.png",
    type: "job",
    url: "https://www.vitalliance.fr"
  },
  {
    id: 18,
    name: "Département (job76)",
    description: "Le Département de la Seine-Maritime présente ses offres d'emploi, de stages et d'apprentissage via la plateforme job76.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/fr/f/f2/Seine-Maritime_%2876%29_logo_2018.svg",
    type: "job",
    url: "https://www.seinemaritime.fr"
  },
  {
    id: 19,
    name: "Cursus",
    description: "Cursus accompagne les publics dans l'orientation et la construction de parcours de formation vers l'emploi.",
    imgUrl: "",
    type: "formation",
    url: ""
  },
  {
    id: 20,
    name: "Mutuale",
    description: "Mutuale est une mutuelle de santé et de prévoyance qui recrute régulièrement sur le territoire.",
    imgUrl: "https://www.mutuale.fr/images/logomutualervbblanc.png",
    type: "job",
    url: "https://www.mutuale.fr"
  },
  {
    id: 21,
    name: "Media Formation",
    description: "Media Formation propose des formations professionnelles en bureautique, informatique et compétences transversales.",
    imgUrl: "https://www.media-formation.fr/wp-content/uploads/2021/02/Logo-Media-Formation72dpi.png",
    type: "formation",
    url: "https://www.media-formation.fr/"
  },
  {
    id: 22,
    name: "Kangourou kids",
    description: "Kangourou Kids est un réseau d'agences de garde d'enfants à domicile qui recrute des intervenants à temps plein ou partiel.",
    imgUrl: "https://pbs.twimg.com/profile_images/1100046363356733440/-2MxmLRH_400x400.png",
    type: "job",
    url: "https://www.kangouroukids.fr"
  },
  {
    id: 23,
    name: "Habitat 76",
    description: "Habitat 76 est l'office public de l'habitat de la Seine-Maritime, gestionnaire de logements sociaux et employeur territorial.",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp6CsGwZ5qKBNtl_6RQaR_zGIYPimWOfgSbQ&s",
    type: "job",
    url: "https://www.habitat76.fr"
  },
  {
    id: 24,
    name: "Réseau S12P Centre IFESSSU",
    description: "Le réseau S12P - IFESSSU regroupe des acteurs de la formation et de l'économie sociale et solidaire pour favoriser l'insertion professionnelle.",
    imgUrl: "https://ifesssu.fr/wp-content/uploads/logo-ifesssu.png",
    type: "formation",
    url: "https://ifesssu.fr/"
  },
  {
    id: 25,
    name: "GSET",
    description: "GSET est une structure locale proposant des emplois dans les services techniques et industriels.",
    imgUrl: "https://gset.fr/wp-content/uploads/2022/03/gset-RVB.png",
    type: "job",
    url: "https://gset.fr/"
  },
  {
    id: 26,
    name: "Convivio",
    description: "Convivio est un groupe de restauration collective présent en Normandie, qui recrute en cuisine, service et logistique.",
    imgUrl: "https://www.lemarathonvert.org/scripts/files/669a05857dfde5.20898255/convivio.jpg",
    type: "job",
    url: "https://www.convivio.fr"
  },
  {
    id: 27,
    name: "Transdev",
    description: "Transdev exploite des réseaux de transport public et recrute des conducteurs, agents de maintenance et fonctions support.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Transdev_logo_2018.png",
    type: "job",
    url: "https://www.transdev.com"
  },
  {
    id: 28,
    name: "Leroy Merlin",
    description: "Leroy Merlin est une enseigne de bricolage et d'aménagement de la maison qui propose de nombreux postes en magasin et logistique.",
    imgUrl: "https://logo-marque.com/wp-content/uploads/2022/04/Leroy-Merlin-Logo-1996.jpg",
    type: "job",
    url: "https://www.leroymerlin.fr"
  },
  {
    id: 29,
    name: "ADMR76",
    description: "L'ADMR 76 développe des services à domicile pour tous et recrute des aides à domicile et auxiliaires de vie.",
    imgUrl: "https://www.interaction01.info/wp-content/uploads/2024/06/Logo-ADMR.png",
    type: "job",
    url: "https://www.fede76.admr.org/"
  },
  {
    id: 30,
    name: "Intérim Nation Rouen",
    description: "Intérim Nation Rouen est une agence d'emploi qui propose des missions et des recrutements dans de nombreux secteurs.",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH3qeUVCbpVhl5h6KnAAMA0L31n5XJ58SxGQ&s",
    type: "job",
    url: "https://www.interim-nation.fr"
  },
  {
    id: 31,
    name: "GEIQ BTP",
    description: "Le GEIQ BTP recrute en contrat de professionnalisation et d'apprentissage pour les entreprises du bâtiment et des travaux publics.",
    imgUrl: "https://www.fondamenti.fr/assets/img/portfolios/bloc-marque-lesgeiq.png",
    type: "job",
    url: "https://www.geiqbtp.fr"
  },
  {
    id: 32,
    name: "CESI",
    description: "CESI est un campus d'enseignement supérieur et de formation professionnelle en ingénierie, informatique et management.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/fr/e/ef/Logo_cesi_2022.png",
    type: "formation",
    url: "https://www.cesi.fr"
  },
  {
    id: 33,
    name: "Videal",
    description: "Videal est une entreprise adaptée ou d'insertion qui crée des emplois pour des personnes en situation de handicap.",
    imgUrl: "https://www.groupevideal.net/wp-content/uploads/2018/06/groupe-videal.png",
    type: "job",
    url: "https://www.groupevideal.net/"
  },
  {
    id: 34,
    name: "Sacro sup’ Sacré coeur Rouen",
    description: "Sacro Sup’ Sacré Cœur Rouen est un établissement d’enseignement supérieur proposant des formations post-bac.",
    imgUrl: "https://www.sacre-coeur-rouen.fr/resources/logo-sacre-coeur-2021.png",
    type: "formation",
    url: "https://www.sacre-coeur-rouen.fr/fr/sacro-sup"
  },
  {
    id: 35,
    name: "Greta Rouen Maritime",
    description: "Le GRETA Rouen Maritime est un réseau public qui propose des formations continues pour adultes dans de nombreux domaines.",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3jevM_r0OdyFHsecBtYVGTlMt91fhqo4oNQ&s",
    type: "formation",
    url: "https://greta.ac-normandie.fr/"
  },
  {
    id: 36,
    name: "Humando Dieppe",
    description: "Humando Insertion Dieppe est une agence d'intérim d'insertion qui accompagne les publics éloignés de l'emploi.",
    imgUrl: "https://www.pagesjaunes.fr/media/newdam/9a/93/d7/00/00/9a/33/ec/87/cd/5d399a93d700009a33ec87cd/5d399a93d700009a33ec87ce.png",
    type: "job",
    url: "https://www.humando.fr"
  },
  {
    id: 37,
    name: "Ville de Grand-Couronne",
    description: "La Ville de Grand-Couronne présente ses offres d'emploi, de stages et d'apprentissage dans les services municipaux.",
    imgUrl: "https://grand-couronne.fr/wp-content/uploads/2022/08/cropped-logo-grand-couronne-couleur.png",
    type: "job",
    url: "https://grand-couronne.fr"
  },
  {
    id: 38,
    name: "Nouvelle attitude",
    description: "Nouvelle Attitude est une entreprise d'insertion spécialisée dans la collecte et le recyclage de papiers et déchets.",
    imgUrl: "https://cdn.prod.website-files.com/6395cc4bdd443004f95f77bf/643ff65ec299b6b0bdd91c06_Logo_600x600.png",
    type: "job",
    url: "https://www.nouvelle-attitude.fr"
  },
  {
    id: 39,
    name: "NGE",
    description: "NGE est un groupe de BTP qui conçoit et réalise des infrastructures de transport, de génie civil et d'aménagement.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/fr/thumb/8/8b/Logo-NGE.svg/3840px-Logo-NGE.svg.png",
    type: "job",
    url: "https://www.nge.fr"
  },
  {
    id: 40,
    name: "Alliance Emploi",
    description: "Alliance Emploi est un groupement d'employeurs qui propose des CDI à temps partagé et des contrats en alternance.",
    imgUrl: "https://cdn.prod.website-files.com/601ba5d52fca05d9f4692d27/670e7d275af22d90677c30cb_DC_Website_Alliance_Bandeau_Photo.jpg",
    type: "job",
    url: "https://www.alliance-emploi.org"
  },
  {
    id: 41,
    name: "ECF Cotard",
    description: "ECF Cotard est une école de conduite et de formation professionnelle notamment aux permis poids lourds et transport.",
    imgUrl: "https://www.ecf.asso.fr/storage/file_manager_files/2024/07/logo-ecf.png",
    type: "formation",
    url: "https://www.ecf.asso.fr/reseau/cotard"
  },
  {
    id: 42,
    name: "EPIDE",
    description: "L'EPIDE accompagne des jeunes de 18 à 25 ans éloignés de l'emploi via un parcours d'insertion résidentiel.",
    imgUrl: "https://jeune.epide.fr/app/uploads/2024/01/header-epidex2.png",
    type: "formation",
    url: "https://www.epide.fr"
  },
  {
    id: 43,
    name: "Randstad in house",
    description: "Randstad Inhouse est une filiale de Randstad spécialisée dans les recrutements directement sur les sites industriels et logistiques.",
    imgUrl: "https://www.semaine-emploi-handicap.com/sites/default/files/images/standard/randstad.png",
    type: "job",
    url: "https://www.randstad.fr/"
},
{
    id: 44,
    name: "Randstad in house (2)",
    description: "Deuxième stand Randstad Inhouse dédié au recrutement pour d'autres sites partenaires du territoire.",
    imgUrl: "https://www.semaine-emploi-handicap.com/sites/default/files/images/standard/randstad.png",
    type: "job",
    url: "https://www.randstad.fr/recruteurs/interim-grands-volumes/"
  },
  {
    id: 45,
    name: "Caisse d’épargne",
    description: "La Caisse d'Épargne recrute dans les métiers de la banque de détail, conseil clientèle et fonctions support.",
    imgUrl: "https://www.aups.fr/images/adirectory/items/caisse_epargne.jpg",
    type: "job",
    url: "https://www.caisse-epargne.fr"
  },
  {
    id: 46,
    name: "Armée de l’air et de l’espace",
    description: "L'Armée de l'air et de l'espace propose de nombreux métiers opérationnels, techniques et administratifs, avec ou sans diplôme.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Logo_de_l%27Arm%C3%A9e_de_l%27Air_et_de_l%27Espace.svg/langfr-250px-Logo_de_l%27Arm%C3%A9e_de_l%27Air_et_de_l%27Espace.svg.png",
    type: "job",
    url: "https://devenir-aviateur.gouv.fr/"
  },
  {
    id: 47,
    name: "Unik emploi",
    description: "Unik Emploi est une structure locale de recrutement proposant des offres dans plusieurs secteurs.",
    imgUrl: "https://unik-emploi.fr/wp-content/uploads/2025/09/logo_unik_footer.png",
    type: "job",
    url: "https://unik-emploi.fr/"
  },
  {
    id: 48,
    name: "Domino RH",
    description: "Domino RH est un groupe de ressources humaines qui propose intérim, CDD, CDI et solutions de recrutement.",
    imgUrl: "https://domino-rh.com/wp-content/uploads/2025/03/Photo-de-profil-logo-bleu.png",
    type: "job",
    url: "https://domino-rh.com/"
  },
  {
    id: 49,
    name: "EPNAK",
    description: "EPNAK accompagne les personnes en situation de handicap vers l'autonomie et l'emploi via des établissements et services médico-sociaux.",
    imgUrl: "https://www.epnak.org/wp-content/uploads/2020/09/pngPlan-de-travail-11x.png",
    type: "formation",
    url: "https://www.epnak.org"
  },
  {
    id: 50,
    name: "Edison Formation",
    description: "Edison Formation propose des parcours de formation professionnelle dans le tertiaire, le commerce et d'autres domaines.",
    imgUrl: "https://media.licdn.com/dms/image/v2/C560BAQHcMDOX8x_HAQ/company-logo_200_200/company-logo_200_200/0/1661956375462?e=2147483647&v=beta&t=t27kah5j58guhle0wy3NMB67yLn-bysiRt-sX1oL-mI",
    type: "formation",
    url: "https://edisonformation.fr/"
  },
  {
    id: 51,
    name: "Leclerc SER",
    description: "Leclerc SER représente un centre E.Leclerc qui recrute en magasin, logistique et services supports.",
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ25LgKB4jRVPB7jmwXCIu6tzcch0QFgepBQ&s",
    type: "job",
    url: "https://www.e-leclerc.com"
  },
  {
    id: 52,
    name: "Ma solution formation",
    description: "Ma solution formation accompagne les personnes dans la construction et le financement de leurs projets de formation.",
    imgUrl: "https://masolutionformation.com/wp-content/themes/msf/screenshot.png",
    type: "formation",
    url: "https://masolutionformation.com"
  },
  {
    id: 53,
    name: "Immersion facilitée (France Travail)",
    description: "Immersion facilitée est un dispositif France Travail permettant de découvrir un métier par des périodes en entreprise.",
    imgUrl: "https://upload.wikimedia.org/wikipedia/fr/thumb/8/8d/France-travail-2023.svg/1280px-France-travail-2023.svg.png",
    type: "job",
    url: "https://www.francetravail.org"
  },
];


function buildStandCard(standDAO){
    const cardElement = document.createElement("div");
    cardElement.className = "stand-card";
    cardElement.innerHTML = `<img class="stand-img" src="${standDAO.imgUrl}" alt="Logo de l'entreprise ${standDAO.name}">
        <div class="stand-info">
            <div class="stand-info-header">
                <h3 class="stand-info-title">${standDAO.name}</h3>
                <span class="bubble bubble-stand">n° ${standDAO.id} </span>
                <span class="bubble bubble-${standDAO.type}">Stand ${standDAO.type === "job" ? "Job" : "Formation"}</span>
            </div>
            <p>${standDAO.description}</p>
            <a  target="_blank" class="stand-url" href="${standDAO.url}">Consulter leur site</a>
        </div>`;
    return cardElement;
}

function main(query){
    const gridContainer = document.getElementById("container");
    gridContainer.innerHTML = "";
    if (query !== undefined){
        dummyData
        .filter(stand => stand.name.toLowerCase().includes(query.toLowerCase()))
        .forEach(stand => gridContainer.appendChild(buildStandCard(stand)));
    }else{
        dummyData.forEach(stand => gridContainer.appendChild(buildStandCard(stand)));
    }
}

const searchInput = document.getElementById('search-input');
document.addEventListener("DOMContentLoaded", ()=> main());
searchInput.addEventListener("input", (e)=> main(searchInput.value));