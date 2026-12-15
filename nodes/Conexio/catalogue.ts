// Generated from the Conexio API specification. Do not edit by hand.
import type { Entite } from './types';

export const CATALOGUE: Entite[] = [
 {
  "entite": "CompanyInfo",
  "un": "Company Info",
  "des": "Company Info",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NomEntreprise",
    "type": "string",
    "libelle": "Company Name"
   },
   {
    "cle": "Addresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "cle": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "cle": "Pays",
    "type": "string",
    "libelle": "Country"
   },
   {
    "cle": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "cle": "NoTelephone",
    "type": "string",
    "libelle": "Phone Number"
   },
   {
    "cle": "NoTelephone2",
    "type": "string",
    "libelle": "Phone Number 2"
   },
   {
    "cle": "PersonneContact",
    "type": "string",
    "libelle": "Contact Person"
   },
   {
    "cle": "EmailPrincipal",
    "type": "string",
    "libelle": "Main Email"
   },
   {
    "cle": "SiteWebMain",
    "type": "string",
    "libelle": "Main Website"
   },
   {
    "cle": "GL_PeriodeComptableCourante",
    "type": "integer",
    "libelle": "Current GL Period"
   },
   {
    "cle": "GL_NbPeriodeComptable",
    "type": "integer",
    "libelle": "Number Of GL Periods"
   },
   {
    "cle": "GL_NomColonneBudgetGL1",
    "type": "string",
    "libelle": "GL Budget Column 1 Name"
   },
   {
    "cle": "GL_NomColonneBudgetGL2",
    "type": "string",
    "libelle": "GL Budget Column 2 Name"
   },
   {
    "cle": "GL_NomColonneBudgetGL3",
    "type": "string",
    "libelle": "GL Budget Column 3 Name"
   },
   {
    "cle": "ARDefaultPaymentMode",
    "type": "string",
    "libelle": "AR Default Payment Mode"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "GLAccount",
  "un": "GL Account",
  "des": "GL Accounts",
  "cle": "NoCompteGL",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "NomCompteGL",
    "type": "string",
    "libelle": "GL Account Name"
   }
  ],
  "expand": [
   {
    "nom": "AnneeCourante",
    "libelle": "Current Year"
   },
   {
    "nom": "Budget01",
    "libelle": "Budget 1"
   },
   {
    "nom": "Budget02",
    "libelle": "Budget 2"
   },
   {
    "nom": "Budget03",
    "libelle": "Budget 3"
   },
   {
    "nom": "LignesAllocation",
    "libelle": "Allocation Lines"
   },
   {
    "nom": "AnneePrécédente",
    "libelle": "Previous Year"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoCompteGL",
    "liste": null,
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "NomCompteGL",
    "liste": null,
    "chemin": [
     "NomCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Name",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "TypeDeCompte",
    "liste": null,
    "chemin": [
     "TypeDeCompte"
    ],
    "type": "string",
    "libelle": "Account Type",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   }
  ],
  "champsModifier": [
   {
    "cle": "NoCompteGL",
    "liste": null,
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomCompteGL",
    "liste": null,
    "chemin": [
     "NomCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Name",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "cle": "NomCompteGL",
    "type": "string",
    "libelle": "GL Account Name"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDeCompte",
    "type": "string",
    "libelle": "Account Type"
   },
   {
    "cle": "ActifPassif",
    "type": "string",
    "libelle": "Asset Or Liability"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "GLBatch",
  "un": "GL Batch",
  "des": "GL Batches",
  "cle": "BatchNumber",
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "LastModifiedDate",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "BatchNumber",
    "type": "string",
    "libelle": "Batch Number"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "BatchNumber",
    "liste": null,
    "chemin": [
     "BatchNumber"
    ],
    "type": "string",
    "libelle": "Batch Number",
    "requis": true,
    "requisPour": [
     "Acomba"
    ]
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RecurringFrequency",
    "liste": null,
    "chemin": [
     "RecurringFrequency"
    ],
    "type": "string",
    "libelle": "Recurring Frequency",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RecurringFrequencyDescription",
    "liste": null,
    "chemin": [
     "RecurringFrequencyDescription"
    ],
    "type": "string",
    "libelle": "Recurring Frequency Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IsRecurring",
    "liste": null,
    "chemin": [
     "IsRecurring"
    ],
    "type": "boolean",
    "libelle": "Is Recurring",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RecurringOnFixedDayOfMonth",
    "liste": null,
    "chemin": [
     "RecurringOnFixedDayOfMonth"
    ],
    "type": "string",
    "libelle": "Recurring On Fixed Day Of Month",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "BatchNumber",
    "type": "string",
    "libelle": "Batch Number"
   },
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "RecurringFrequency",
    "type": "string",
    "libelle": "Recurring Frequency"
   },
   {
    "cle": "RecurringFrequencyDescription",
    "type": "string",
    "libelle": "Recurring Frequency Description"
   },
   {
    "cle": "IsRecurring",
    "type": "boolean",
    "libelle": "Is Recurring"
   },
   {
    "cle": "RecurringOnFixedDayOfMonth",
    "type": "string",
    "libelle": "Recurring On Fixed Day Of Month"
   },
   {
    "cle": "LastPostedDate",
    "type": "date",
    "libelle": "Last Posted Date"
   },
   {
    "cle": "StatusName",
    "type": "string",
    "libelle": "Status Name"
   },
   {
    "cle": "IsInUse",
    "type": "boolean",
    "libelle": "Is In Use"
   },
   {
    "cle": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   }
  ]
 },
 {
  "entite": "GLJournalEntry",
  "un": "Journal Entry",
  "des": "Journal Entries",
  "cle": "NoEcritureComptable",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateEcriture",
  "recherche": [
   {
    "nom": "NoEcritureComptable",
    "type": "string",
    "libelle": "Journal Entry Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "DateEcriture",
    "type": "date",
    "libelle": "Entry Date"
   },
   {
    "nom": "PériodeGLÉcriture",
    "type": "integer",
    "libelle": "GL Period"
   },
   {
    "nom": "NoLot_Ecriture",
    "type": "integer",
    "libelle": "Entry Batch Number"
   },
   {
    "nom": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "nom": "NoDocumentSource",
    "type": "string",
    "libelle": "Source Document Number"
   },
   {
    "nom": "PartiePrenanteNoUniqueSystemSource",
    "type": "string",
    "libelle": "Stakeholder Source System ID"
   }
  ],
  "expand": [
   {
    "nom": "LignesÉcriture",
    "libelle": "Lines"
   }
  ],
  "champsCreer": [
   {
    "cle": "DateEcriture",
    "liste": null,
    "chemin": [
     "DateEcriture"
    ],
    "type": "date",
    "libelle": "Entry Date",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Sage 50"
    ]
   },
   {
    "cle": "DescriptionEcriture",
    "liste": null,
    "chemin": [
     "DescriptionÉcriture"
    ],
    "type": "string",
    "libelle": "Entry Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PeriodeGLEcriture",
    "liste": null,
    "chemin": [
     "PériodeGLÉcriture"
    ],
    "type": "integer",
    "libelle": "GL Period",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoLot_Ecriture",
    "liste": null,
    "chemin": [
     "NoLot_Ecriture"
    ],
    "type": "integer",
    "libelle": "Entry Batch Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoEcritureComptable",
    "liste": null,
    "chemin": [
     "NoEcritureComptable"
    ],
    "type": "string",
    "libelle": "Journal Entry Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Montant_Ecriture",
    "liste": null,
    "chemin": [
     "Montant_Ecriture"
    ],
    "type": "number",
    "libelle": "Entry Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PartiePrenanteNo",
    "liste": null,
    "chemin": [
     "PartiePrenanteNo"
    ],
    "type": "string",
    "libelle": "Stakeholder Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoDocumentSource",
    "liste": null,
    "chemin": [
     "NoDocumentSource"
    ],
    "type": "string",
    "libelle": "Source Document Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__ComptesGL__NoCompteGL",
    "liste": "LignesÉcriture",
    "chemin": [
     "ComptesGL",
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account: GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__ComptesGL__TypeDeCompte",
    "liste": "LignesÉcriture",
    "chemin": [
     "ComptesGL",
     "TypeDeCompte"
    ],
    "type": "string",
    "libelle": "GL Account: Account Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Montant_Ecriture",
    "liste": "LignesÉcriture",
    "chemin": [
     "Montant_Écriture"
    ],
    "type": "number",
    "libelle": "Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__DescriptionLignes",
    "liste": "LignesÉcriture",
    "chemin": [
     "DescriptionLignes"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Projet_No",
    "liste": "LignesÉcriture",
    "chemin": [
     "Projet_No"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Direction_DebitCredit",
    "liste": "LignesÉcriture",
    "chemin": [
     "Direction_DebitCredit"
    ],
    "type": "string",
    "libelle": "Debit Or Credit",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Projet_NoUniqueSystemesource",
    "liste": "LignesÉcriture",
    "chemin": [
     "Projet_NoUniqueSystemesource"
    ],
    "type": "string",
    "libelle": "Project Source System ID",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "DateEcriture",
    "liste": null,
    "chemin": [
     "DateEcriture"
    ],
    "type": "date",
    "libelle": "Entry Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DescriptionEcriture",
    "liste": null,
    "chemin": [
     "DescriptionÉcriture"
    ],
    "type": "string",
    "libelle": "Entry Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Montant_Ecriture",
    "liste": null,
    "chemin": [
     "Montant_Ecriture"
    ],
    "type": "number",
    "libelle": "Entry Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PartiePrenanteNo",
    "liste": null,
    "chemin": [
     "PartiePrenanteNo"
    ],
    "type": "string",
    "libelle": "Stakeholder Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__ComptesGL__NoCompteGL",
    "liste": "LignesÉcriture",
    "chemin": [
     "ComptesGL",
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account: GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Direction_DebitCredit",
    "liste": "LignesÉcriture",
    "chemin": [
     "Direction_DebitCredit"
    ],
    "type": "string",
    "libelle": "Debit Or Credit",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Montant_Ecriture",
    "liste": "LignesÉcriture",
    "chemin": [
     "Montant_Écriture"
    ],
    "type": "number",
    "libelle": "Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__DescriptionLignes",
    "liste": "LignesÉcriture",
    "chemin": [
     "DescriptionLignes"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LignesEcriture__Projet_NoUniqueSystemesource",
    "liste": "LignesÉcriture",
    "chemin": [
     "Projet_NoUniqueSystemesource"
    ],
    "type": "string",
    "libelle": "Project Source System ID",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "ComptesGL.NoCompteGL",
    "type": "string",
    "libelle": "Comptes GL No Compte GL"
   },
   {
    "cle": "Direction_DebitCredit",
    "type": "string",
    "libelle": "Debit Or Credit"
   },
   {
    "cle": "Montant_Écriture",
    "type": "number",
    "libelle": "Amount"
   },
   {
    "cle": "DescriptionLignes",
    "type": "string",
    "libelle": "Line Description"
   },
   {
    "cle": "Projet_No",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoEcritureComptable",
    "type": "string",
    "libelle": "Journal Entry Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "DateEcriture",
    "type": "date",
    "libelle": "Entry Date"
   },
   {
    "cle": "DescriptionÉcriture",
    "type": "string",
    "libelle": "Entry Description"
   },
   {
    "cle": "PériodeGLÉcriture",
    "type": "integer",
    "libelle": "GL Period"
   },
   {
    "cle": "NoLot_Ecriture",
    "type": "integer",
    "libelle": "Entry Batch Number"
   },
   {
    "cle": "Montant_Ecriture",
    "type": "number",
    "libelle": "Entry Amount"
   },
   {
    "cle": "NoDocumentSource",
    "type": "string",
    "libelle": "Source Document Number"
   },
   {
    "cle": "PartiePrenanteNo",
    "type": "string",
    "libelle": "Stakeholder Number"
   },
   {
    "cle": "PartiePrenanteNoUniqueSystemSource",
    "type": "string",
    "libelle": "Stakeholder Source System ID"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "Projet_NoUniqueSystemesource",
    "type": "string",
    "libelle": "Project Source System ID"
   }
  ]
 },
 {
  "entite": "GLJournalEntryLine",
  "un": "Journal Entry Line",
  "des": "Journal Entry Lines",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "DescriptionLignes",
    "type": "string",
    "libelle": "Line Description"
   },
   {
    "cle": "Direction_DebitCredit",
    "type": "string",
    "libelle": "Debit Or Credit"
   },
   {
    "cle": "TypeÉcriture",
    "type": "string",
    "libelle": "Entry Type"
   },
   {
    "cle": "Projet_No",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "Projet_NoUniqueSystemesource",
    "type": "string",
    "libelle": "Project Source System ID"
   },
   {
    "cle": "Montant_Écriture",
    "type": "number",
    "libelle": "Amount"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   }
  ]
 },
 {
  "entite": "GLProject",
  "un": "GL Project",
  "des": "GL Projects",
  "cle": "NoProjet",
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NomProjet",
    "type": "string",
    "libelle": "Project Name"
   },
   {
    "cle": "TypeProjet",
    "type": "string",
    "libelle": "Project Type"
   },
   {
    "cle": "NoUniqueSystemeSourceSegment1",
    "type": "string",
    "libelle": "Segment 1 Source System ID"
   },
   {
    "cle": "NoUniqueSystemeSourceSegment2",
    "type": "string",
    "libelle": "Segment 2 Source System ID"
   },
   {
    "cle": "NoUniqueSystemeSourceSegment3",
    "type": "string",
    "libelle": "Segment 3 Source System ID"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "NoPeriode",
    "type": "integer",
    "libelle": "Period Number"
   },
   {
    "cle": "ValeurAuCompte",
    "type": "number",
    "libelle": "Account Value"
   }
  ]
 },
 {
  "entite": "GLProjectBalance",
  "un": "GL Project Balance",
  "des": "GL Project Balances",
  "cle": "GLProjectBalanceId",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "GLProjectBalanceId",
    "type": "string",
    "libelle": "GL Project Balance ID"
   },
   {
    "cle": "GLProjectNo",
    "type": "string",
    "libelle": "GL Project Number"
   },
   {
    "cle": "GLProjectId",
    "type": "string",
    "libelle": "GL Project ID"
   },
   {
    "cle": "GLAccountId",
    "type": "string",
    "libelle": "GL Account ID"
   },
   {
    "cle": "GLAccountNo",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "string",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "FinancialTransaction",
  "un": "Financial Transaction",
  "des": "Financial Transactions",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   }
  ],
  "expand": [
   {
    "nom": "InfoClientFacturerA",
    "libelle": "Bill To Customer"
   },
   {
    "nom": "TermeDePaiement",
    "libelle": "Payment Term"
   },
   {
    "nom": "LigneFacture",
    "libelle": "Lines"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoteGlobaleExterne01",
    "liste": null,
    "chemin": [
     "NoteGlobaleExterne01"
    ],
    "type": "string",
    "libelle": "External Note",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Devise",
    "liste": null,
    "chemin": [
     "Devise"
    ],
    "type": "string",
    "libelle": "Currency",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "CompteRecevable_No",
    "type": "string",
    "libelle": "Receivable Account Number"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "NoteGlobaleExterne01",
    "type": "string",
    "libelle": "External Note"
   },
   {
    "cle": "Devise",
    "type": "string",
    "libelle": "Currency"
   }
  ]
 },
 {
  "entite": "Tax",
  "un": "Tax",
  "des": "Taxes",
  "cle": "Taxe_Numero",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "Taxe_Numero",
    "type": "string",
    "libelle": "Tax Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "NomTaxe",
    "type": "string",
    "libelle": "Tax Name"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "Taxe_Numero",
    "liste": null,
    "chemin": [
     "Taxe_Numero"
    ],
    "type": "string",
    "libelle": "Tax Number",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "Taxe_Description",
    "liste": null,
    "chemin": [
     "Taxe_Description"
    ],
    "type": "string",
    "libelle": "Tax Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Taxe_NumeroLegalGouv",
    "liste": null,
    "chemin": [
     "Taxe_NumeroLegalGouv"
    ],
    "type": "string",
    "libelle": "Government Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGL_PerceivedTax",
    "liste": null,
    "chemin": [
     "NoCompteGL_PerceivedTax"
    ],
    "type": "string",
    "libelle": "Collected Tax GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGL_PayedTax",
    "liste": null,
    "chemin": [
     "NoCompteGL_PayedTax"
    ],
    "type": "string",
    "libelle": "Paid Tax GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "MontantTaxe",
    "liste": null,
    "chemin": [
     "MontantTaxe"
    ],
    "type": "number",
    "libelle": "Tax Amount",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "Taxe_Numero",
    "liste": null,
    "chemin": [
     "Taxe_Numero"
    ],
    "type": "string",
    "libelle": "Tax Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Taxe_Description",
    "liste": null,
    "chemin": [
     "Taxe_Description"
    ],
    "type": "string",
    "libelle": "Tax Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Taxe_NumeroLegalGouv",
    "liste": null,
    "chemin": [
     "Taxe_NumeroLegalGouv"
    ],
    "type": "string",
    "libelle": "Government Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGL_PerceivedTax",
    "liste": null,
    "chemin": [
     "NoCompteGL_PerceivedTax"
    ],
    "type": "string",
    "libelle": "Collected Tax GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGL_PayedTax",
    "liste": null,
    "chemin": [
     "NoCompteGL_PayedTax"
    ],
    "type": "string",
    "libelle": "Paid Tax GL Account Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "Taxe_Numero",
    "type": "string",
    "libelle": "Tax Number"
   },
   {
    "cle": "Taxe_Description",
    "type": "string",
    "libelle": "Tax Description"
   },
   {
    "cle": "MontantTaxe",
    "type": "number",
    "libelle": "Tax Amount"
   },
   {
    "cle": "Taxe_NumeroLegalGouv",
    "type": "string",
    "libelle": "Government Tax Registration Number"
   },
   {
    "cle": "NoCompteGL_PayedTax",
    "type": "string",
    "libelle": "Paid Tax GL Account Number"
   },
   {
    "cle": "NoCompteGL_PerceivedTax",
    "type": "string",
    "libelle": "Collected Tax GL Account Number"
   },
   {
    "cle": "NoTaxe",
    "type": "string",
    "libelle": "Tax Number"
   },
   {
    "cle": "NomTaxe",
    "type": "string",
    "libelle": "Tax Name"
   }
  ]
 },
 {
  "entite": "TaxGroup",
  "un": "Tax Group",
  "des": "Tax Groups",
  "cle": "NoGroupeTaxe",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": true,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoGroupeTaxe",
    "type": "string",
    "libelle": "Tax Group Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoGroupeTaxe",
    "liste": null,
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "groupeTaxeDetails__NoTaxe",
    "liste": "groupeTaxeDetails",
    "chemin": [
     "NoTaxe"
    ],
    "type": "string",
    "libelle": "Tax Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "groupeTaxeDetails__OrdreApparition",
    "liste": "groupeTaxeDetails",
    "chemin": [
     "OrdreApparition"
    ],
    "type": "string",
    "libelle": "Display Order",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoGroupeTaxe",
    "liste": null,
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "groupeTaxeDetails__NoTaxe",
    "liste": "groupeTaxeDetails",
    "chemin": [
     "NoTaxe"
    ],
    "type": "string",
    "libelle": "Tax Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "groupeTaxeDetails__OrdreApparition",
    "liste": "groupeTaxeDetails",
    "chemin": [
     "OrdreApparition"
    ],
    "type": "string",
    "libelle": "Display Order",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoGroupeTaxe",
    "type": "string",
    "libelle": "Tax Group Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   }
  ]
 },
 {
  "entite": "Customer",
  "un": "Customer",
  "des": "Customers",
  "cle": "NoClient",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": true,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoClient",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "NomClient",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "nom": "Adresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "nom": "Adresse2",
    "type": "string",
    "libelle": "Address 2"
   },
   {
    "nom": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "nom": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "nom": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "nom": "Pays",
    "type": "string",
    "libelle": "Country"
   },
   {
    "nom": "EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Main Email Address"
   },
   {
    "nom": "Email2_Adresse",
    "type": "string",
    "libelle": "Email 2 Address"
   },
   {
    "nom": "Email3_Adresse",
    "type": "string",
    "libelle": "Email 3 Address"
   },
   {
    "nom": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "nom": "CleTri1",
    "type": "string",
    "libelle": "Sort Key 1"
   },
   {
    "nom": "NomPersonneContact",
    "type": "string",
    "libelle": "Contact Name"
   },
   {
    "nom": "SiteWeb",
    "type": "string",
    "libelle": "Website"
   },
   {
    "nom": "Territoire",
    "type": "string",
    "libelle": "Territory"
   },
   {
    "nom": "TermeDePaiement_No",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "nom": "NoGroupeTaxe",
    "type": "string",
    "libelle": "Tax Group Number"
   },
   {
    "nom": "MargeCredit_MontantMarge",
    "type": "number",
    "libelle": "Credit Limit Amount"
   },
   {
    "nom": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "nom": "NoModeExpeditionDefaut",
    "type": "string",
    "libelle": "Default Shipping Method Number"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoClient",
    "liste": null,
    "chemin": [
     "NoClient"
    ],
    "type": "string",
    "libelle": "Customer Number",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "NomClient",
    "liste": null,
    "chemin": [
     "NomClient"
    ],
    "type": "string",
    "libelle": "Customer Name",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go",
     "QuickBooks Online"
    ]
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Adresse",
    "liste": null,
    "chemin": [
     "Adresse"
    ],
    "type": "string",
    "libelle": "Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Ville",
    "liste": null,
    "chemin": [
     "Ville"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodePostal",
    "liste": null,
    "chemin": [
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_No",
    "liste": null,
    "chemin": [
     "TermeDePaiement_No"
    ],
    "type": "string",
    "libelle": "Payment Term Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SiteWeb",
    "liste": null,
    "chemin": [
     "SiteWeb"
    ],
    "type": "string",
    "libelle": "Website",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CommentairesClients",
    "liste": null,
    "chemin": [
     "CommentairesClients"
    ],
    "type": "string",
    "libelle": "Customer Comments",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LangueClient",
    "liste": null,
    "chemin": [
     "LangueClient"
    ],
    "type": "string",
    "libelle": "Customer Language",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "MargeCredit_MontantMarge",
    "liste": null,
    "chemin": [
     "MargeCredit_MontantMarge"
    ],
    "type": "number",
    "libelle": "Credit Limit Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_NomComplet",
    "liste": null,
    "chemin": [
     "TermeDePaiement_NomComplet"
    ],
    "type": "string",
    "libelle": "Payment Term Full Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoGroupeTaxe",
    "liste": null,
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Province",
    "liste": null,
    "chemin": [
     "Province"
    ],
    "type": "string",
    "libelle": "Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Adresse2",
    "liste": null,
    "chemin": [
     "Adresse2"
    ],
    "type": "string",
    "libelle": "Address 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Pays",
    "liste": null,
    "chemin": [
     "Pays"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Telephone_Principal__Numero",
    "liste": null,
    "chemin": [
     "Telephone_Principal",
     "Numero"
    ],
    "type": "string",
    "libelle": "Main Phone: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Telephone_Telecopieur__Numero",
    "liste": null,
    "chemin": [
     "Telephone_Telecopieur",
     "Numero"
    ],
    "type": "string",
    "libelle": "Fax: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomPersonneContact",
    "liste": null,
    "chemin": [
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CleTri1",
    "liste": null,
    "chemin": [
     "CleTri1"
    ],
    "type": "string",
    "libelle": "Sort Key 1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_Adresse",
    "liste": null,
    "chemin": [
     "Email2_Adresse"
    ],
    "type": "string",
    "libelle": "Email 2 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Territoire",
    "liste": null,
    "chemin": [
     "Territoire"
    ],
    "type": "string",
    "libelle": "Territory",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoModeExpeditionDefaut",
    "liste": null,
    "chemin": [
     "NoModeExpeditionDefaut"
    ],
    "type": "string",
    "libelle": "Default Shipping Method Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListeTelephonique__Numero",
    "liste": "ListeTelephonique",
    "chemin": [
     "Numero"
    ],
    "type": "string",
    "libelle": "Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoClient",
    "liste": null,
    "chemin": [
     "NoClient"
    ],
    "type": "string",
    "libelle": "Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomClient",
    "liste": null,
    "chemin": [
     "NomClient"
    ],
    "type": "string",
    "libelle": "Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Adresse",
    "liste": null,
    "chemin": [
     "Adresse"
    ],
    "type": "string",
    "libelle": "Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Ville",
    "liste": null,
    "chemin": [
     "Ville"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodePostal",
    "liste": null,
    "chemin": [
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_No",
    "liste": null,
    "chemin": [
     "TermeDePaiement_No"
    ],
    "type": "string",
    "libelle": "Payment Term Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SiteWeb",
    "liste": null,
    "chemin": [
     "SiteWeb"
    ],
    "type": "string",
    "libelle": "Website",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CommentairesClients",
    "liste": null,
    "chemin": [
     "CommentairesClients"
    ],
    "type": "string",
    "libelle": "Customer Comments",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LangueClient",
    "liste": null,
    "chemin": [
     "LangueClient"
    ],
    "type": "string",
    "libelle": "Customer Language",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "MargeCredit_MontantMarge",
    "liste": null,
    "chemin": [
     "MargeCredit_MontantMarge"
    ],
    "type": "number",
    "libelle": "Credit Limit Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_NomComplet",
    "liste": null,
    "chemin": [
     "TermeDePaiement_NomComplet"
    ],
    "type": "string",
    "libelle": "Payment Term Full Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoGroupeTaxe",
    "liste": null,
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Province",
    "liste": null,
    "chemin": [
     "Province"
    ],
    "type": "string",
    "libelle": "Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Adresse2",
    "liste": null,
    "chemin": [
     "Adresse2"
    ],
    "type": "string",
    "libelle": "Address 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Pays",
    "liste": null,
    "chemin": [
     "Pays"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Telephone_Principal__Numero",
    "liste": null,
    "chemin": [
     "Telephone_Principal",
     "Numero"
    ],
    "type": "string",
    "libelle": "Main Phone: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Telephone_Telecopieur__Numero",
    "liste": null,
    "chemin": [
     "Telephone_Telecopieur",
     "Numero"
    ],
    "type": "string",
    "libelle": "Fax: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomPersonneContact",
    "liste": null,
    "chemin": [
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListeTelephonique__Numero",
    "liste": "ListeTelephonique",
    "chemin": [
     "Numero"
    ],
    "type": "string",
    "libelle": "Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoClient",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NomClient",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "cle": "FicheNomComplet",
    "type": "string",
    "libelle": "Full Name"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "Bool_ClientComptoir",
    "type": "boolean",
    "libelle": "Is Counter Sale Customer"
   },
   {
    "cle": "DescriptionAdresse",
    "type": "string",
    "libelle": "Address Description"
   },
   {
    "cle": "Adresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "cle": "Adresse2",
    "type": "string",
    "libelle": "Address 2"
   },
   {
    "cle": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "cle": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "cle": "Pays",
    "type": "string",
    "libelle": "Country"
   },
   {
    "cle": "MRC",
    "type": "string",
    "libelle": "Regional County (MRC)"
   },
   {
    "cle": "CleTri1",
    "type": "string",
    "libelle": "Sort Key 1"
   },
   {
    "cle": "NomPersonneContact",
    "type": "string",
    "libelle": "Contact Name"
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Main Email Address"
   },
   {
    "cle": "EmailPrincipal_Desc",
    "type": "string",
    "libelle": "Main Email Description"
   },
   {
    "cle": "EmailPrincipal_EstEtatDeCompte",
    "type": "boolean",
    "libelle": "Main Email Receives Statements"
   },
   {
    "cle": "EmailPrincipal_EstEmailFacturation",
    "type": "boolean",
    "libelle": "Main Email Receives Invoices"
   },
   {
    "cle": "EmailPrincipal_EstPublicite",
    "type": "boolean",
    "libelle": "Main Email Receives Marketing"
   },
   {
    "cle": "Email2_Adresse",
    "type": "string",
    "libelle": "Email 2 Address"
   },
   {
    "cle": "Email2_Desc",
    "type": "string",
    "libelle": "Email 2 Description"
   },
   {
    "cle": "Email2_EstEtatDeCompte",
    "type": "boolean",
    "libelle": "Email 2 Receives Statements"
   },
   {
    "cle": "Email2_EstEmailFacturation",
    "type": "boolean",
    "libelle": "Email 2 Receives Invoices"
   },
   {
    "cle": "Email2_EstPublicite",
    "type": "boolean",
    "libelle": "Email 2 Receives Marketing"
   },
   {
    "cle": "Email3_Adresse",
    "type": "string",
    "libelle": "Email 3 Address"
   },
   {
    "cle": "Email3_Desc",
    "type": "string",
    "libelle": "Email 3 Description"
   },
   {
    "cle": "Email3_EstEtatDeCompte",
    "type": "boolean",
    "libelle": "Email 3 Receives Statements"
   },
   {
    "cle": "Email3_EstEmailFacturation",
    "type": "boolean",
    "libelle": "Email 3 Receives Invoices"
   },
   {
    "cle": "Email3_EstPublicite",
    "type": "boolean",
    "libelle": "Email 3 Receives Marketing"
   },
   {
    "cle": "SiteWeb",
    "type": "string",
    "libelle": "Website"
   },
   {
    "cle": "Telephone_Principal",
    "type": "string",
    "libelle": "Main Phone"
   },
   {
    "cle": "Telephone_Telecopieur",
    "type": "string",
    "libelle": "Fax"
   },
   {
    "cle": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "cle": "NoVendeur_NoUniqueSystemSource",
    "type": "string",
    "libelle": "Salesperson Source System ID"
   },
   {
    "cle": "Vendeur_NomComplet",
    "type": "string",
    "libelle": "Salesperson Full Name"
   },
   {
    "cle": "Territoire",
    "type": "string",
    "libelle": "Territory"
   },
   {
    "cle": "Territoire_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Territory Source System ID"
   },
   {
    "cle": "Territoire_NomComplet",
    "type": "string",
    "libelle": "Territory Full Name"
   },
   {
    "cle": "ClientFacturation_No",
    "type": "string",
    "libelle": "Billing Customer Number"
   },
   {
    "cle": "ClientFacturation_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Billing Customer Source System ID"
   },
   {
    "cle": "NoModeExpeditionDefaut",
    "type": "string",
    "libelle": "Default Shipping Method Number"
   },
   {
    "cle": "NoModeExpeditionDefaut_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Default Shipping Method Source System ID"
   },
   {
    "cle": "InfoLivraisonSpeciale1",
    "type": "string",
    "libelle": "Special Delivery Instructions 1"
   },
   {
    "cle": "InfoLivraisonSpeciale2",
    "type": "string",
    "libelle": "Special Delivery Instructions 2"
   },
   {
    "cle": "TermeDePaiement_No",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "cle": "TermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "cle": "TermeDePaiement_NomComplet",
    "type": "string",
    "libelle": "Payment Term Full Name"
   },
   {
    "cle": "MargeCredit_MontantMarge",
    "type": "number",
    "libelle": "Credit Limit Amount"
   },
   {
    "cle": "MargeCredit_TypeMarge",
    "type": "string",
    "libelle": "Credit Limit Type"
   },
   {
    "cle": "NiveauPrixClient",
    "type": "string",
    "libelle": "Customer Price Level"
   },
   {
    "cle": "InfoAgeDesComptes",
    "type": "string",
    "libelle": "Account Aging"
   },
   {
    "cle": "NoGroupeTaxe",
    "type": "string",
    "libelle": "Tax Group Number"
   },
   {
    "cle": "NoGroupeTaxe_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Tax Group Source System ID"
   },
   {
    "cle": "CompteRecevable",
    "type": "string",
    "libelle": "Receivable Account"
   },
   {
    "cle": "CompteRecevable_No",
    "type": "string",
    "libelle": "Receivable Account Number"
   },
   {
    "cle": "PPA_Actif",
    "type": "boolean",
    "libelle": "Preauthorized Payment Active"
   },
   {
    "cle": "PPA_NoInstitution",
    "type": "string",
    "libelle": "Preauthorized Payment Institution Number"
   },
   {
    "cle": "PPA_NoSuccursale",
    "type": "string",
    "libelle": "Preauthorized Payment Branch Number"
   },
   {
    "cle": "PPA_NoCompte",
    "type": "string",
    "libelle": "Preauthorized Payment Account Number"
   },
   {
    "cle": "Projet_No",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "Projet_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Project Source System ID"
   },
   {
    "cle": "DateRefference1",
    "type": "date",
    "libelle": "Reference Date 1"
   },
   {
    "cle": "DateRefference2",
    "type": "date",
    "libelle": "Reference Date 2"
   },
   {
    "cle": "DescriptionDateRefference1",
    "type": "string",
    "libelle": "Reference Date 1 Description"
   },
   {
    "cle": "DescriptionDateRefference2",
    "type": "string",
    "libelle": "Reference Date 2 Description"
   },
   {
    "cle": "DateOuvertureDossier",
    "type": "date",
    "libelle": "Account Opening Date"
   },
   {
    "cle": "LangueClient",
    "type": "string",
    "libelle": "Customer Language"
   },
   {
    "cle": "CommentairesClients",
    "type": "string",
    "libelle": "Customer Comments"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "CustomerAddress",
  "un": "Customer Address",
  "des": "Customer Addresses",
  "cle": "Code",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "LastModifiedDate",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "Code",
    "type": "string",
    "libelle": "Code"
   },
   {
    "nom": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "nom": "Id",
    "type": "string",
    "libelle": "ID"
   },
   {
    "nom": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "AddressLine1",
    "type": "string",
    "libelle": "Address Line1"
   },
   {
    "nom": "AddressLine2",
    "type": "string",
    "libelle": "Address Line2"
   },
   {
    "nom": "AddressLine3",
    "type": "string",
    "libelle": "Address Line3"
   },
   {
    "nom": "AddressLine4",
    "type": "string",
    "libelle": "Address Line4"
   },
   {
    "nom": "City",
    "type": "string",
    "libelle": "City"
   },
   {
    "nom": "State",
    "type": "string",
    "libelle": "State"
   },
   {
    "nom": "Country",
    "type": "string",
    "libelle": "Country"
   },
   {
    "nom": "PostalCode",
    "type": "string",
    "libelle": "Code Postal"
   },
   {
    "nom": "Territory",
    "type": "string",
    "libelle": "Territory"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "CustomerId",
    "liste": null,
    "chemin": [
     "CustomerId"
    ],
    "type": "string",
    "libelle": "Customer ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Code",
    "liste": null,
    "chemin": [
     "Code"
    ],
    "type": "string",
    "libelle": "Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IsActive",
    "liste": null,
    "chemin": [
     "IsActive"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IsPrimary",
    "liste": null,
    "chemin": [
     "IsPrimary"
    ],
    "type": "boolean",
    "libelle": "Is Primary",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine1",
    "liste": null,
    "chemin": [
     "AddressLine1"
    ],
    "type": "string",
    "libelle": "Address Line1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine2",
    "liste": null,
    "chemin": [
     "AddressLine2"
    ],
    "type": "string",
    "libelle": "Address Line2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine3",
    "liste": null,
    "chemin": [
     "AddressLine3"
    ],
    "type": "string",
    "libelle": "Address Line3",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine4",
    "liste": null,
    "chemin": [
     "AddressLine4"
    ],
    "type": "string",
    "libelle": "Address Line4",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "City",
    "liste": null,
    "chemin": [
     "City"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "State",
    "liste": null,
    "chemin": [
     "State"
    ],
    "type": "string",
    "libelle": "State",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Country",
    "liste": null,
    "chemin": [
     "Country"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PostalCode",
    "liste": null,
    "chemin": [
     "PostalCode"
    ],
    "type": "string",
    "libelle": "Code Postal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Territory",
    "liste": null,
    "chemin": [
     "Territory"
    ],
    "type": "string",
    "libelle": "Territory",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "CustomerId",
    "liste": null,
    "chemin": [
     "CustomerId"
    ],
    "type": "string",
    "libelle": "Customer ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Code",
    "liste": null,
    "chemin": [
     "Code"
    ],
    "type": "string",
    "libelle": "Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IsActive",
    "liste": null,
    "chemin": [
     "IsActive"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IsPrimary",
    "liste": null,
    "chemin": [
     "IsPrimary"
    ],
    "type": "boolean",
    "libelle": "Is Primary",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine1",
    "liste": null,
    "chemin": [
     "AddressLine1"
    ],
    "type": "string",
    "libelle": "Address Line1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine2",
    "liste": null,
    "chemin": [
     "AddressLine2"
    ],
    "type": "string",
    "libelle": "Address Line2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine3",
    "liste": null,
    "chemin": [
     "AddressLine3"
    ],
    "type": "string",
    "libelle": "Address Line3",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "AddressLine4",
    "liste": null,
    "chemin": [
     "AddressLine4"
    ],
    "type": "string",
    "libelle": "Address Line4",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "City",
    "liste": null,
    "chemin": [
     "City"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "State",
    "liste": null,
    "chemin": [
     "State"
    ],
    "type": "string",
    "libelle": "State",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Country",
    "liste": null,
    "chemin": [
     "Country"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PostalCode",
    "liste": null,
    "chemin": [
     "PostalCode"
    ],
    "type": "string",
    "libelle": "Code Postal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Territory",
    "liste": null,
    "chemin": [
     "Territory"
    ],
    "type": "string",
    "libelle": "Territory",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   },
   {
    "cle": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "cle": "Code",
    "type": "string",
    "libelle": "Code"
   },
   {
    "cle": "Id",
    "type": "string",
    "libelle": "ID"
   },
   {
    "cle": "IsActive",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "IsPrimary",
    "type": "boolean",
    "libelle": "Is Primary"
   },
   {
    "cle": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "AddressLine1",
    "type": "string",
    "libelle": "Address Line1"
   },
   {
    "cle": "AddressLine2",
    "type": "string",
    "libelle": "Address Line2"
   },
   {
    "cle": "AddressLine3",
    "type": "string",
    "libelle": "Address Line3"
   },
   {
    "cle": "AddressLine4",
    "type": "string",
    "libelle": "Address Line4"
   },
   {
    "cle": "City",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "State",
    "type": "string",
    "libelle": "State"
   },
   {
    "cle": "Country",
    "type": "string",
    "libelle": "Country"
   },
   {
    "cle": "PostalCode",
    "type": "string",
    "libelle": "Code Postal"
   },
   {
    "cle": "Territory",
    "type": "string",
    "libelle": "Territory"
   }
  ]
 },
 {
  "entite": "CustomerBid",
  "un": "Customer Quote",
  "des": "Customer Quotes",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "nom": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   }
  ],
  "expand": [
   {
    "nom": "ListeReglement",
    "libelle": "Payments"
   },
   {
    "nom": "ProductGroup_PurchaseGlAccount",
    "libelle": "Product Group Purchase GL Account"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateExpirationDocument",
    "liste": null,
    "chemin": [
     "DateExpirationDocument"
    ],
    "type": "date",
    "libelle": "Document Expiry Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoModeExpedition",
    "liste": null,
    "chemin": [
     "NoModeExpedition"
    ],
    "type": "string",
    "libelle": "Shipping Method Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoSoumissionReference",
    "liste": null,
    "chemin": [
     "NoSoumissionRéférence"
    ],
    "type": "string",
    "libelle": "Reference Quote Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateExpirationDocument",
    "liste": null,
    "chemin": [
     "DateExpirationDocument"
    ],
    "type": "date",
    "libelle": "Document Expiry Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoModeExpedition",
    "liste": null,
    "chemin": [
     "NoModeExpedition"
    ],
    "type": "string",
    "libelle": "Shipping Method Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoSoumissionReference",
    "liste": null,
    "chemin": [
     "NoSoumissionRéférence"
    ],
    "type": "string",
    "libelle": "Reference Quote Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "DateExpirationDocument",
    "type": "date",
    "libelle": "Document Expiry Date"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "cle": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "cle": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "cle": "NoModeExpedition",
    "type": "string",
    "libelle": "Shipping Method Number"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "cle": "NoSoumissionRéférence",
    "type": "string",
    "libelle": "Reference Quote Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   }
  ]
 },
 {
  "entite": "CustomerBidLine",
  "un": "Customer Quote Line",
  "des": "Customer Quote Lines",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "NoLigneFacture",
    "type": "string",
    "libelle": "Line Number"
   },
   {
    "cle": "TypeLigne",
    "type": "string",
    "libelle": "Line Type"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "DescriptionLigne",
    "type": "string",
    "libelle": "Line Description"
   },
   {
    "cle": "strNoProduit",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "cle": "strNoProduit_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Product Source System ID"
   },
   {
    "cle": "QteFacture",
    "type": "number",
    "libelle": "Quantity Invoiced"
   },
   {
    "cle": "QteCommande",
    "type": "number",
    "libelle": "Quantity Ordered"
   },
   {
    "cle": "QuantityBilled",
    "type": "number",
    "libelle": "Quantity Billed"
   },
   {
    "cle": "MontantRabais_pct",
    "type": "number",
    "libelle": "Discount Percent"
   },
   {
    "cle": "PrixOrig",
    "type": "number",
    "libelle": "Original Price"
   },
   {
    "cle": "PrixFinal",
    "type": "number",
    "libelle": "Final Price"
   },
   {
    "cle": "PrixCoutant",
    "type": "number",
    "libelle": "Cost Price"
   },
   {
    "cle": "Montant_SousTotalLigne",
    "type": "number",
    "libelle": "Line Subtotal"
   },
   {
    "cle": "Montant_Unitaire_Taxe1",
    "type": "number",
    "libelle": "Tax 1 Unit Amount"
   },
   {
    "cle": "Montant_Unitaire_Taxe2",
    "type": "number",
    "libelle": "Tax 2 Unit Amount"
   },
   {
    "cle": "Montant_TotalLigne",
    "type": "number",
    "libelle": "Line Total"
   },
   {
    "cle": "ActualTaxRateIdUsed_Taxe1",
    "type": "string",
    "libelle": "Tax Rate ID Used (Tax 1)"
   },
   {
    "cle": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "cle": "NoCompteGL_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "GL Account Source System ID"
   },
   {
    "cle": "strNoGroupeProduit",
    "type": "string",
    "libelle": "Product Group Number"
   },
   {
    "cle": "strNoGroupeProduit_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Product Group Source System ID"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoProjet_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Project Source System ID"
   },
   {
    "cle": "ItemProduit_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Product Item Source System ID"
   },
   {
    "cle": "Caracteristique01_No",
    "type": "string",
    "libelle": "Attribute 1 Number"
   },
   {
    "cle": "Caracteristique01_ValeurNo",
    "type": "string",
    "libelle": "Attribute 1 Value Number"
   },
   {
    "cle": "NiveauPrixRabaisLigne",
    "type": "string",
    "libelle": "Line Discount Price Level"
   },
   {
    "cle": "BackOrderPermit",
    "type": "string",
    "libelle": "Back Order Permit"
   },
   {
    "cle": "MustHideInvoicingLineToFinalPrinting",
    "type": "string",
    "libelle": "Hide Line When Printing"
   },
   {
    "cle": "NoSerieProduit",
    "type": "string",
    "libelle": "Product Serial Number"
   },
   {
    "cle": "NoSerieProduit_NoUniqueSystemSource",
    "type": "string",
    "libelle": "Product Serial Source System ID"
   },
   {
    "cle": "NoProduitFournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Product Number Source System ID"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "string",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "CustomerOrder",
  "un": "Customer Order",
  "des": "Customer Orders",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "nom": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "nom": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "nom": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "nom": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "nom": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "nom": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "nom": "NoModeExpedition",
    "type": "string",
    "libelle": "Shipping Method Number"
   },
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "nom": "NoSoumissionRéférence",
    "type": "string",
    "libelle": "Reference Quote Number"
   },
   {
    "nom": "InfoClientFacturerA.NoClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Number"
   },
   {
    "nom": "InfoClientFacturerA.NomClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Name"
   },
   {
    "nom": "InfoClientFacturerA.Adresse",
    "type": "string",
    "libelle": "Bill To Customer: Address"
   },
   {
    "nom": "InfoClientFacturerA.Ville",
    "type": "string",
    "libelle": "Bill To Customer: City"
   },
   {
    "nom": "InfoClientFacturerA.Province",
    "type": "string",
    "libelle": "Bill To Customer: Province"
   },
   {
    "nom": "InfoClientFacturerA.CodePostal",
    "type": "string",
    "libelle": "Bill To Customer: Postal Code"
   },
   {
    "nom": "InfoClientFacturerA.Pays",
    "type": "string",
    "libelle": "Bill To Customer: Country"
   },
   {
    "nom": "InfoClientFacturerA.EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Bill To Customer: Main Email Address"
   },
   {
    "nom": "InfoClientLivrerA.NoClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Number"
   },
   {
    "nom": "InfoClientLivrerA.NomClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Name"
   },
   {
    "nom": "InfoClientLivrerA.Adresse",
    "type": "string",
    "libelle": "Ship To Customer: Address"
   },
   {
    "nom": "InfoClientLivrerA.Ville",
    "type": "string",
    "libelle": "Ship To Customer: City"
   },
   {
    "nom": "InfoClientLivrerA.Province",
    "type": "string",
    "libelle": "Ship To Customer: Province"
   },
   {
    "nom": "InfoClientLivrerA.CodePostal",
    "type": "string",
    "libelle": "Ship To Customer: Postal Code"
   },
   {
    "nom": "InfoClientLivrerA.Pays",
    "type": "string",
    "libelle": "Ship To Customer: Country"
   },
   {
    "nom": "InfoClientLivrerA.EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Ship To Customer: Main Email Address"
   }
  ],
  "expand": [
   {
    "nom": "ListeReglement",
    "libelle": "Payments"
   },
   {
    "nom": "ProductGroup_PurchaseGlAccount",
    "libelle": "Product Group Purchase GL Account"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTypeTransaction",
    "liste": null,
    "chemin": [
     "SousTypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Subtype",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Province",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Province"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Email2_Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Email2_Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Email 2 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Telephone_Principal__Numero",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Telephone_Principal",
     "Numero"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Main Phone: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Telephone_Telecopieur__Numero",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Telephone_Telecopieur",
     "Numero"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Fax: Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Province",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Province"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoLigneFacture",
    "liste": "LigneFacture",
    "chemin": [
     "NoLigneFacture"
    ],
    "type": "integer",
    "libelle": "Line Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__UniteMesure",
    "liste": "LigneFacture",
    "chemin": [
     "UniteMesure"
    ],
    "type": "string",
    "libelle": "Unit Of Measure",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTypeTransaction",
    "liste": null,
    "chemin": [
     "SousTypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Subtype",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "SousTypeTransaction",
    "type": "string",
    "libelle": "Transaction Subtype"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "cle": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "cle": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "cle": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "cle": "NoModeExpedition",
    "type": "string",
    "libelle": "Shipping Method Number"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "cle": "NoSoumissionRéférence",
    "type": "string",
    "libelle": "Reference Quote Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "EstInversee",
    "type": "boolean",
    "libelle": "Is Reversed"
   }
  ]
 },
 {
  "entite": "CustomerOrderLine",
  "un": "Customer Order Line",
  "des": "Customer Order Lines",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "LigneFacture",
    "type": "string",
    "libelle": "Lines"
   }
  ]
 },
 {
  "entite": "CustomerInvoice",
  "un": "Customer Invoice",
  "des": "Customer Invoices",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": "Facture",
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "nom": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "nom": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "nom": "InfoClientFacturerA.NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Bill To Customer: Source System ID"
   },
   {
    "nom": "InfoClientFacturerA.NoClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Number"
   },
   {
    "nom": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "nom": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "nom": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "nom": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "nom": "InfoClientFacturerA.NomClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Name"
   },
   {
    "nom": "InfoClientFacturerA.Province",
    "type": "string",
    "libelle": "Bill To Customer: Province"
   },
   {
    "nom": "InfoClientFacturerA.Ville",
    "type": "string",
    "libelle": "Bill To Customer: City"
   },
   {
    "nom": "InfoClientFacturerA.Adresse",
    "type": "string",
    "libelle": "Bill To Customer: Address"
   },
   {
    "nom": "InfoClientLivrerA.NoClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Number"
   },
   {
    "nom": "InfoClientLivrerA.NomClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Name"
   },
   {
    "nom": "InfoClientLivrerA.Province",
    "type": "string",
    "libelle": "Ship To Customer: Province"
   },
   {
    "nom": "InfoClientLivrerA.Ville",
    "type": "string",
    "libelle": "Ship To Customer: City"
   },
   {
    "nom": "InfoClientLivrerA.Adresse",
    "type": "string",
    "libelle": "Ship To Customer: Address"
   }
  ],
  "expand": [
   {
    "nom": "ListeReglement",
    "libelle": "Payments"
   },
   {
    "nom": "ProductGroup_PurchaseGlAccount",
    "libelle": "Product Group Purchase GL Account"
   },
   {
    "nom": "InfoClientFacturerA",
    "libelle": "Bill To Customer"
   },
   {
    "nom": "InfoClientLivrerA",
    "libelle": "Ship To Customer"
   },
   {
    "nom": "LigneFacture",
    "libelle": "Lines"
   }
  ],
  "champsCreer": [
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": [
     "Acomba",
     "QuickBooks Online"
    ]
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": [
     "Acomba"
    ]
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoSoumissionReference",
    "liste": null,
    "chemin": [
     "NoSoumissionRéférence"
    ],
    "type": "string",
    "libelle": "Reference Quote Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Province",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Province"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoLigneFacture",
    "liste": "LigneFacture",
    "chemin": [
     "NoLigneFacture"
    ],
    "type": "integer",
    "libelle": "Line Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "GL Account Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__Montant_TotalLigne",
    "liste": "LigneFacture",
    "chemin": [
     "Montant_TotalLigne"
    ],
    "type": "number",
    "libelle": "Line Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoGroupeTaxe",
    "liste": "LigneFacture",
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoSoumissionReference",
    "liste": null,
    "chemin": [
     "NoSoumissionRéférence"
    ],
    "type": "string",
    "libelle": "Reference Quote Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoVendeur",
    "liste": null,
    "chemin": [
     "NoVendeur"
    ],
    "type": "string",
    "libelle": "Salesperson Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoTerritoire",
    "liste": null,
    "chemin": [
     "NoTerritoire"
    ],
    "type": "string",
    "libelle": "Territory Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoLigneFacture",
    "liste": "LigneFacture",
    "chemin": [
     "NoLigneFacture"
    ],
    "type": "integer",
    "libelle": "Line Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__Montant_TotalLigne",
    "liste": "LigneFacture",
    "chemin": [
     "Montant_TotalLigne"
    ],
    "type": "number",
    "libelle": "Line Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "GL Account Source System ID",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "cle": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "cle": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "cle": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "cle": "NoSoumissionRéférence",
    "type": "string",
    "libelle": "Reference Quote Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "EstInversee",
    "type": "boolean",
    "libelle": "Is Reversed"
   }
  ]
 },
 {
  "entite": "CustomerInvoiceLine",
  "un": "Customer Invoice Line",
  "des": "Customer Invoice Lines",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   }
  ]
 },
 {
  "entite": "CustomerARInvoice",
  "un": "Receivable Invoice",
  "des": "Receivable Invoices",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "InfoClientFacturerA.NoClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Number"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "SousTypeTransaction",
    "type": "string",
    "libelle": "Transaction Subtype"
   },
   {
    "nom": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "nom": "NoVendeur",
    "type": "string",
    "libelle": "Salesperson Number"
   },
   {
    "nom": "NoTerritoire",
    "type": "string",
    "libelle": "Territory Number"
   },
   {
    "nom": "InfoClientLivrerA.NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Ship To Customer: Source System ID"
   }
  ],
  "expand": [
   {
    "nom": "LigneFacture",
    "libelle": "Lines"
   },
   {
    "nom": "InfoClientFacturerA",
    "libelle": "Bill To Customer"
   },
   {
    "nom": "InfoClientLivrerA",
    "libelle": "Ship To Customer"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "string",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "string",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Project Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "string",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Project Source System ID",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "CompteRecevable_No",
    "type": "string",
    "libelle": "Receivable Account Number"
   },
   {
    "cle": "TotalFacture",
    "type": "string",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "string",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "SousTypeTransaction",
    "type": "string",
    "libelle": "Transaction Subtype"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "string",
    "libelle": "Last Modified"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   }
  ]
 },
 {
  "entite": "CustomerARInvoiceLine",
  "un": "Receivable Invoice Line",
  "des": "Receivable Invoice Lines",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "DescriptionLigne",
    "type": "string",
    "libelle": "Line Description"
   },
   {
    "cle": "PrixFinal",
    "type": "number",
    "libelle": "Final Price"
   },
   {
    "cle": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "cle": "NoCompteGL_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "GL Account Source System ID"
   },
   {
    "cle": "NoLigneFacture",
    "type": "integer",
    "libelle": "Line Number"
   },
   {
    "cle": "strNoProduit",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "cle": "QteFacture",
    "type": "number",
    "libelle": "Quantity Invoiced"
   },
   {
    "cle": "QteCommande",
    "type": "number",
    "libelle": "Quantity Ordered"
   },
   {
    "cle": "PrixOrig",
    "type": "number",
    "libelle": "Original Price"
   },
   {
    "cle": "PrixCoutant",
    "type": "number",
    "libelle": "Cost Price"
   },
   {
    "cle": "MontantRabais_pct",
    "type": "number",
    "libelle": "Discount Percent"
   },
   {
    "cle": "Montant_SousTotalLigne",
    "type": "number",
    "libelle": "Line Subtotal"
   },
   {
    "cle": "Montant_TotalLigne",
    "type": "number",
    "libelle": "Line Total"
   },
   {
    "cle": "NoGroupeTaxe",
    "type": "string",
    "libelle": "Tax Group Number"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "UniteMesure",
    "type": "string",
    "libelle": "Unit Of Measure"
   },
   {
    "cle": "TypeLigne",
    "type": "string",
    "libelle": "Line Type"
   },
   {
    "cle": "strNoGroupeProduit",
    "type": "string",
    "libelle": "Product Group Number"
   }
  ]
 },
 {
  "entite": "CustomerInvoicePayment",
  "un": "Customer Payment",
  "des": "Customer Payments",
  "cle": "NumeroPaiement",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Date_FicheDerniereModification",
  "dateDoc": "DatePaiement",
  "recherche": [
   {
    "nom": "NumeroPaiement",
    "type": "string",
    "libelle": "Payment Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "Client_No",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "nom": "TypePaiement",
    "type": "string",
    "libelle": "Payment Type"
   },
   {
    "nom": "Client_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Customer Source System ID"
   }
  ],
  "expand": [
   {
    "nom": "Liste_PaiementFacture",
    "libelle": "Invoice Payments"
   },
   {
    "nom": "ListePaiement",
    "libelle": "Payments"
   }
  ],
  "champsCreer": [
   {
    "cle": "Client_No",
    "liste": null,
    "chemin": [
     "Client_No"
    ],
    "type": "string",
    "libelle": "Customer Number",
    "requis": true,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "DatePaiement",
    "liste": null,
    "chemin": [
     "DatePaiement"
    ],
    "type": "date",
    "libelle": "Payment Date",
    "requis": true,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "ReferencePaiement",
    "liste": null,
    "chemin": [
     "ReferencePaiement"
    ],
    "type": "string",
    "libelle": "Payment Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateNotification",
    "liste": null,
    "chemin": [
     "DateNotification"
    ],
    "type": "date",
    "libelle": "Notification Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypePaiement",
    "liste": null,
    "chemin": [
     "TypePaiement"
    ],
    "type": "string",
    "libelle": "Payment Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Client_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "Client_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Customer Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalPaiement",
    "liste": null,
    "chemin": [
     "TotalPaiement"
    ],
    "type": "number",
    "libelle": "Payment Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListePaiement__ModePaiement",
    "liste": "ListePaiement",
    "chemin": [
     "ModePaiement"
    ],
    "type": "string",
    "libelle": "Payment Method",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "Liste_PaiementFacture__Facture_No",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "Facture_No"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__dbl_MontantDuPaiement",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "dbl_MontantDuPaiement"
    ],
    "type": "number",
    "libelle": "Payment Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__dbl_MontantEscompte",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "dbl_MontantEscompte"
    ],
    "type": "number",
    "libelle": "Discount Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__TypeTransaction",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "TypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListePaiement__dbl_MontantPaiement",
    "liste": "ListePaiement",
    "chemin": [
     "dbl_MontantPaiement"
    ],
    "type": "number",
    "libelle": "Payment Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListePaiement__str_NoUniqueSystemeSource_CommandePourDepot",
    "liste": "ListePaiement",
    "chemin": [
     "str_NoUniqueSystemeSource_CommandePourDepot"
    ],
    "type": "string",
    "libelle": "Deposit Order Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__Facture_NoUniqueSystemeSource",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "Facture_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Invoice Source System ID",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "DatePaiement",
    "liste": null,
    "chemin": [
     "DatePaiement"
    ],
    "type": "date",
    "libelle": "Payment Date",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NumeroPaiement",
    "type": "string",
    "libelle": "Payment Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "Client_No",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "cle": "Client_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Customer Source System ID"
   },
   {
    "cle": "DatePaiement",
    "type": "date",
    "libelle": "Payment Date"
   },
   {
    "cle": "DateNotification",
    "type": "date",
    "libelle": "Notification Date"
   },
   {
    "cle": "TotalPaiement",
    "type": "number",
    "libelle": "Payment Total"
   },
   {
    "cle": "TotalEscompte",
    "type": "number",
    "libelle": "Discount Total"
   },
   {
    "cle": "ReferencePaiement",
    "type": "string",
    "libelle": "Payment Reference"
   },
   {
    "cle": "DescriptionPaiementPaiement",
    "type": "string",
    "libelle": "Payment Description"
   },
   {
    "cle": "TypePaiement",
    "type": "string",
    "libelle": "Payment Type"
   },
   {
    "cle": "Recevable",
    "type": "integer",
    "libelle": "Receivable"
   },
   {
    "cle": "Date_FicheDerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "CustomerServiceContract",
  "un": "Service Contract",
  "des": "Service Contracts",
  "cle": "ServiceContractCode",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "LastModifiedDate",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "ServiceContractCode",
    "type": "string",
    "libelle": "Service Contract Code"
   },
   {
    "nom": "ServiceContractId",
    "type": "string",
    "libelle": "Service Contract ID"
   },
   {
    "nom": "ServiceContractName",
    "type": "string",
    "libelle": "Service Contract Name"
   },
   {
    "nom": "SourceSystem",
    "type": "string",
    "libelle": "Source System"
   },
   {
    "nom": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "InternalShortNote",
    "type": "string",
    "libelle": "Internal Short Note"
   },
   {
    "nom": "ContractStartDate",
    "type": "date",
    "libelle": "Contract Start Date"
   },
   {
    "nom": "ContractEndDate",
    "type": "date",
    "libelle": "Contract End Date"
   },
   {
    "nom": "DurationInMonths",
    "type": "string",
    "libelle": "Duration In Months"
   },
   {
    "nom": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "nom": "CustomerCode",
    "type": "string",
    "libelle": "Customer Code"
   },
   {
    "nom": "CustomerExternalId",
    "type": "string",
    "libelle": "Customer External ID"
   },
   {
    "nom": "CustomerName",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "nom": "CustomerContactName",
    "type": "string",
    "libelle": "Customer Contact Name"
   },
   {
    "nom": "InvoicingCustomerId",
    "type": "string",
    "libelle": "Invoicing Customer ID"
   },
   {
    "nom": "InvoicingCustomerCode",
    "type": "string",
    "libelle": "Invoicing Customer Code"
   },
   {
    "nom": "InvoicingCustomerName",
    "type": "string",
    "libelle": "Invoicing Customer Name"
   },
   {
    "nom": "InvoicingContactName",
    "type": "string",
    "libelle": "Invoicing Contact Name"
   },
   {
    "nom": "StatusName",
    "type": "string",
    "libelle": "Status Name"
   },
   {
    "nom": "ContractTypeName",
    "type": "string",
    "libelle": "Contract Type Name"
   },
   {
    "nom": "ContractCategoryName",
    "type": "string",
    "libelle": "Contract Category Name"
   },
   {
    "nom": "ContractPeriodTypeName",
    "type": "string",
    "libelle": "Contract Period Type Name"
   },
   {
    "nom": "BillingPreferenceName",
    "type": "string",
    "libelle": "Billing Preference Name"
   },
   {
    "nom": "LineOfBusinessName",
    "type": "string",
    "libelle": "Line Of Business Name"
   },
   {
    "nom": "ServiceLevelAgreementName",
    "type": "string",
    "libelle": "Service Level Agreement Name"
   },
   {
    "nom": "PurchaseOrderNumber",
    "type": "string",
    "libelle": "Purchase Order Number"
   },
   {
    "nom": "SetupFee",
    "type": "string",
    "libelle": "Setup Fee"
   },
   {
    "nom": "SetupFeeBillingCodeName",
    "type": "string",
    "libelle": "Setup Fee Billing Code Name"
   },
   {
    "nom": "OverageBillingRate",
    "type": "number",
    "libelle": "Overage Billing Rate"
   },
   {
    "nom": "EstimatedRevenue",
    "type": "string",
    "libelle": "Estimated Revenue"
   },
   {
    "nom": "EstimatedCost",
    "type": "number",
    "libelle": "Estimated Cost"
   },
   {
    "nom": "EstimatedHours",
    "type": "number",
    "libelle": "Estimated Hours"
   },
   {
    "nom": "RenewedContractId",
    "type": "string",
    "libelle": "Renewed Contract ID"
   },
   {
    "nom": "ExclusionContractId",
    "type": "string",
    "libelle": "Exclusion Contract ID"
   },
   {
    "nom": "LineCount",
    "type": "string",
    "libelle": "Line Count"
   },
   {
    "nom": "RecurringMonthlyValue",
    "type": "number",
    "libelle": "Recurring Monthly Value"
   },
   {
    "nom": "RecurringAnnualValue",
    "type": "number",
    "libelle": "Recurring Annual Value"
   },
   {
    "nom": "RecurringValuePerPeriod",
    "type": "string",
    "libelle": "Recurring Value Per Period"
   },
   {
    "nom": "ServiceContractVersionId",
    "type": "string",
    "libelle": "Service Contract Version ID"
   },
   {
    "nom": "SCContractType",
    "type": "string",
    "libelle": "SC Contract Type"
   },
   {
    "nom": "SCInvoicingMode",
    "type": "string",
    "libelle": "SC Invoicing Mode"
   },
   {
    "nom": "SCPeriodIntervalBetweenInvoices",
    "type": "string",
    "libelle": "SC Period Interval Between Invoices"
   },
   {
    "nom": "SCPeriodicity",
    "type": "string",
    "libelle": "SC Periodicity"
   },
   {
    "nom": "SCProductGroupAttached",
    "type": "string",
    "libelle": "SC Product Group Attached"
   },
   {
    "nom": "PayePar",
    "type": "string",
    "libelle": "Paid By"
   },
   {
    "nom": "PeriodTotalAmt",
    "type": "number",
    "libelle": "Period Total Amount"
   }
  ],
  "expand": [
   {
    "nom": "Lines",
    "libelle": "Lines"
   }
  ],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "ServiceContractId",
    "type": "string",
    "libelle": "Service Contract ID"
   },
   {
    "cle": "ServiceContractCode",
    "type": "string",
    "libelle": "Service Contract Code"
   },
   {
    "cle": "ServiceContractName",
    "type": "string",
    "libelle": "Service Contract Name"
   },
   {
    "cle": "SourceSystem",
    "type": "string",
    "libelle": "Source System"
   },
   {
    "cle": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "InternalShortNote",
    "type": "string",
    "libelle": "Internal Short Note"
   },
   {
    "cle": "ContractStartDate",
    "type": "date",
    "libelle": "Contract Start Date"
   },
   {
    "cle": "ContractEndDate",
    "type": "date",
    "libelle": "Contract End Date"
   },
   {
    "cle": "DurationInMonths",
    "type": "string",
    "libelle": "Duration In Months"
   },
   {
    "cle": "IsHistorical",
    "type": "boolean",
    "libelle": "Is Historical"
   },
   {
    "cle": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "cle": "CustomerCode",
    "type": "string",
    "libelle": "Customer Code"
   },
   {
    "cle": "CustomerExternalId",
    "type": "string",
    "libelle": "Customer External ID"
   },
   {
    "cle": "CustomerName",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "cle": "CustomerContactName",
    "type": "string",
    "libelle": "Customer Contact Name"
   },
   {
    "cle": "InvoicingCustomerId",
    "type": "string",
    "libelle": "Invoicing Customer ID"
   },
   {
    "cle": "InvoicingCustomerCode",
    "type": "string",
    "libelle": "Invoicing Customer Code"
   },
   {
    "cle": "InvoicingCustomerName",
    "type": "string",
    "libelle": "Invoicing Customer Name"
   },
   {
    "cle": "InvoicingContactName",
    "type": "string",
    "libelle": "Invoicing Contact Name"
   },
   {
    "cle": "StatusName",
    "type": "string",
    "libelle": "Status Name"
   },
   {
    "cle": "IsActive",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "ContractTypeName",
    "type": "string",
    "libelle": "Contract Type Name"
   },
   {
    "cle": "ContractCategoryName",
    "type": "string",
    "libelle": "Contract Category Name"
   },
   {
    "cle": "ContractPeriodTypeName",
    "type": "string",
    "libelle": "Contract Period Type Name"
   },
   {
    "cle": "BillingPreferenceName",
    "type": "string",
    "libelle": "Billing Preference Name"
   },
   {
    "cle": "LineOfBusinessName",
    "type": "string",
    "libelle": "Line Of Business Name"
   },
   {
    "cle": "ServiceLevelAgreementName",
    "type": "string",
    "libelle": "Service Level Agreement Name"
   },
   {
    "cle": "PurchaseOrderNumber",
    "type": "string",
    "libelle": "Purchase Order Number"
   },
   {
    "cle": "SetupFee",
    "type": "string",
    "libelle": "Setup Fee"
   },
   {
    "cle": "SetupFeeBillingCodeName",
    "type": "string",
    "libelle": "Setup Fee Billing Code Name"
   },
   {
    "cle": "OverageBillingRate",
    "type": "number",
    "libelle": "Overage Billing Rate"
   },
   {
    "cle": "EstimatedRevenue",
    "type": "string",
    "libelle": "Estimated Revenue"
   },
   {
    "cle": "EstimatedCost",
    "type": "number",
    "libelle": "Estimated Cost"
   },
   {
    "cle": "EstimatedHours",
    "type": "number",
    "libelle": "Estimated Hours"
   },
   {
    "cle": "IsDefaultContract",
    "type": "boolean",
    "libelle": "Is Default Contract"
   },
   {
    "cle": "IsCompliant",
    "type": "boolean",
    "libelle": "Is Compliant"
   },
   {
    "cle": "RenewedContractId",
    "type": "string",
    "libelle": "Renewed Contract ID"
   },
   {
    "cle": "ExclusionContractId",
    "type": "string",
    "libelle": "Exclusion Contract ID"
   },
   {
    "cle": "LineCount",
    "type": "string",
    "libelle": "Line Count"
   },
   {
    "cle": "RecurringMonthlyValue",
    "type": "number",
    "libelle": "Recurring Monthly Value"
   },
   {
    "cle": "RecurringAnnualValue",
    "type": "number",
    "libelle": "Recurring Annual Value"
   },
   {
    "cle": "RecurringValuePerPeriod",
    "type": "string",
    "libelle": "Recurring Value Per Period"
   },
   {
    "cle": "ExtendedProperties",
    "type": "string",
    "libelle": "Extended Properties"
   },
   {
    "cle": "ServiceContractVersionId",
    "type": "string",
    "libelle": "Service Contract Version ID"
   },
   {
    "cle": "SCContractType",
    "type": "string",
    "libelle": "SC Contract Type"
   },
   {
    "cle": "SCInvoicingMode",
    "type": "string",
    "libelle": "SC Invoicing Mode"
   },
   {
    "cle": "SCPeriodIntervalBetweenInvoices",
    "type": "string",
    "libelle": "SC Period Interval Between Invoices"
   },
   {
    "cle": "SCPeriodicity",
    "type": "string",
    "libelle": "SC Periodicity"
   },
   {
    "cle": "SCProductGroupAttached",
    "type": "string",
    "libelle": "SC Product Group Attached"
   },
   {
    "cle": "PayePar",
    "type": "string",
    "libelle": "Paid By"
   },
   {
    "cle": "IsTravellingFeeIncluded",
    "type": "boolean",
    "libelle": "Is Travelling Fee Included"
   },
   {
    "cle": "IsHourlyFeesIncluded",
    "type": "boolean",
    "libelle": "Is Hourly Fees Included"
   },
   {
    "cle": "PeriodTotalAmt",
    "type": "number",
    "libelle": "Period Total Amount"
   }
  ]
 },
 {
  "entite": "CustomerPaymentTerm",
  "un": "Customer Payment Term",
  "des": "Customer Payment Terms",
  "cle": "NoTermeDePaiement",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "nom": "NoTermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "nom": "NomTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Name"
   },
   {
    "nom": "TypeTerme",
    "type": "string",
    "libelle": "Term Type"
   },
   {
    "nom": "EscompteJour_Escompte",
    "type": "number",
    "libelle": "Early Payment Discount"
   },
   {
    "nom": "EscompteJour_NbJour",
    "type": "integer",
    "libelle": "Early Payment Discount Days"
   },
   {
    "nom": "EscompteJour_NbJourMax",
    "type": "integer",
    "libelle": "Payment Due Days"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term Name",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "TypeTerme",
    "liste": null,
    "chemin": [
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_Escompte",
    "liste": null,
    "chemin": [
     "EscompteJour_Escompte"
    ],
    "type": "number",
    "libelle": "Early Payment Discount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_NbJour",
    "liste": null,
    "chemin": [
     "EscompteJour_NbJour"
    ],
    "type": "integer",
    "libelle": "Early Payment Discount Days",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeTerme",
    "liste": null,
    "chemin": [
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_Escompte",
    "liste": null,
    "chemin": [
     "EscompteJour_Escompte"
    ],
    "type": "number",
    "libelle": "Early Payment Discount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_NbJour",
    "liste": null,
    "chemin": [
     "EscompteJour_NbJour"
    ],
    "type": "integer",
    "libelle": "Early Payment Discount Days",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "cle": "NoTermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "cle": "NomTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Name"
   },
   {
    "cle": "TypeTerme",
    "type": "string",
    "libelle": "Term Type"
   },
   {
    "cle": "EscompteJour_Escompte",
    "type": "number",
    "libelle": "Early Payment Discount"
   },
   {
    "cle": "EscompteJour_NbJour",
    "type": "integer",
    "libelle": "Early Payment Discount Days"
   },
   {
    "cle": "EscompteJour_NbJourMax",
    "type": "integer",
    "libelle": "Payment Due Days"
   }
  ]
 },
 {
  "entite": "Supplier",
  "un": "Supplier",
  "des": "Suppliers",
  "cle": "NoFournisseur",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": true,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoFournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "NomFournisseur",
    "type": "string",
    "libelle": "Supplier Name"
   },
   {
    "nom": "Addresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "nom": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "nom": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "nom": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "nom": "Pays",
    "type": "string",
    "libelle": "Country"
   },
   {
    "nom": "NoEnregistrementTaxeFederale",
    "type": "string",
    "libelle": "Federal Tax Registration Number"
   },
   {
    "nom": "NoEnregistrementTaxeProvinciale",
    "type": "string",
    "libelle": "Provincial Tax Registration Number"
   },
   {
    "nom": "SiteWeb",
    "type": "string",
    "libelle": "Website"
   },
   {
    "nom": "EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Main Email Address"
   },
   {
    "nom": "NomPersonneContact",
    "type": "string",
    "libelle": "Contact Name"
   },
   {
    "nom": "DeviseParDefaut",
    "type": "string",
    "libelle": "Default Currency"
   },
   {
    "nom": "FournisseurPayerA_No",
    "type": "string",
    "libelle": "Pay To Supplier Number"
   },
   {
    "nom": "Langue",
    "type": "string",
    "libelle": "Language"
   },
   {
    "nom": "ComptePayable",
    "type": "string",
    "libelle": "Payable Account"
   },
   {
    "nom": "NoClientLiaison",
    "type": "string",
    "libelle": "Linked Customer Number"
   },
   {
    "nom": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ],
  "expand": [
   {
    "nom": "AccountPayableSettings",
    "libelle": "Account Payable Settings"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFournisseur",
    "liste": null,
    "chemin": [
     "NoFournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go",
     "Avantage"
    ]
   },
   {
    "cle": "NomFournisseur",
    "liste": null,
    "chemin": [
     "NomFournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Name",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go",
     "Avantage",
     "QuickBooks Online"
    ]
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ComptePayable",
    "liste": null,
    "chemin": [
     "ComptePayable"
    ],
    "type": "string",
    "libelle": "Payable Account",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevableNo",
    "liste": null,
    "chemin": [
     "CompteRecevableNo"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Addresse",
    "liste": null,
    "chemin": [
     "Addresse"
    ],
    "type": "string",
    "libelle": "Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Ville",
    "liste": null,
    "chemin": [
     "Ville"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodePostal",
    "liste": null,
    "chemin": [
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Pays",
    "liste": null,
    "chemin": [
     "Pays"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_No",
    "liste": null,
    "chemin": [
     "TermeDePaiement_No"
    ],
    "type": "string",
    "libelle": "Payment Term Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGLAchat",
    "liste": null,
    "chemin": [
     "NoCompteGLAchat"
    ],
    "type": "string",
    "libelle": "Purchase GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomPersonneContact",
    "liste": null,
    "chemin": [
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SiteWeb",
    "liste": null,
    "chemin": [
     "SiteWeb"
    ],
    "type": "string",
    "libelle": "Website",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Langue",
    "liste": null,
    "chemin": [
     "Langue"
    ],
    "type": "string",
    "libelle": "Language",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Desc",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Desc"
    ],
    "type": "string",
    "libelle": "Main Email Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_EstPublicite",
    "liste": null,
    "chemin": [
     "EmailPrincipal_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Main Email Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_Adresse",
    "liste": null,
    "chemin": [
     "Email2_Adresse"
    ],
    "type": "string",
    "libelle": "Email 2 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_Desc",
    "liste": null,
    "chemin": [
     "Email2_Desc"
    ],
    "type": "string",
    "libelle": "Email 2 Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_EstPublicite",
    "liste": null,
    "chemin": [
     "Email2_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Email 2 Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_Adresse",
    "liste": null,
    "chemin": [
     "Email3_Adresse"
    ],
    "type": "string",
    "libelle": "Email 3 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_Desc",
    "liste": null,
    "chemin": [
     "Email3_Desc"
    ],
    "type": "string",
    "libelle": "Email 3 Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_EstPublicite",
    "liste": null,
    "chemin": [
     "Email3_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Email 3 Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantNom",
    "liste": null,
    "chemin": [
     "RepresentantNom"
    ],
    "type": "string",
    "libelle": "Representative Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantEmail",
    "liste": null,
    "chemin": [
     "RepresentantEmail"
    ],
    "type": "string",
    "libelle": "Representative Email",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantTelephone",
    "liste": null,
    "chemin": [
     "RepresentantTelephone"
    ],
    "type": "string",
    "libelle": "Representative Phone",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantTelephoneExt",
    "liste": null,
    "chemin": [
     "RepresentantTelephoneExt"
    ],
    "type": "string",
    "libelle": "Representative Phone Extension",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InternalNotes",
    "liste": null,
    "chemin": [
     "InternalNotes"
    ],
    "type": "string",
    "libelle": "Internal Notes",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoEnregistrementTaxeFederale",
    "liste": null,
    "chemin": [
     "NoEnregistrementTaxeFederale"
    ],
    "type": "string",
    "libelle": "Federal Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoEnregistrementTaxeProvinciale",
    "liste": null,
    "chemin": [
     "NoEnregistrementTaxeProvinciale"
    ],
    "type": "string",
    "libelle": "Provincial Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Province",
    "liste": null,
    "chemin": [
     "Province"
    ],
    "type": "string",
    "libelle": "Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DeviseParDefaut",
    "liste": null,
    "chemin": [
     "DeviseParDefaut"
    ],
    "type": "string",
    "libelle": "Default Currency",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ExpenseAccountNumber",
    "liste": null,
    "chemin": [
     "ExpenseAccountNumber"
    ],
    "type": "string",
    "libelle": "Expense Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FournisseurPayerA_No",
    "liste": null,
    "chemin": [
     "FournisseurPayerA_No"
    ],
    "type": "string",
    "libelle": "Pay To Supplier Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListeTelephonique__Numero",
    "liste": "ListeTelephonique",
    "chemin": [
     "Numero"
    ],
    "type": "string",
    "libelle": "Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFournisseur",
    "liste": null,
    "chemin": [
     "NoFournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomFournisseur",
    "liste": null,
    "chemin": [
     "NomFournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ComptePayable",
    "liste": null,
    "chemin": [
     "ComptePayable"
    ],
    "type": "string",
    "libelle": "Payable Account",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevableNo",
    "liste": null,
    "chemin": [
     "CompteRecevableNo"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Addresse",
    "liste": null,
    "chemin": [
     "Addresse"
    ],
    "type": "string",
    "libelle": "Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Ville",
    "liste": null,
    "chemin": [
     "Ville"
    ],
    "type": "string",
    "libelle": "City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodePostal",
    "liste": null,
    "chemin": [
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Pays",
    "liste": null,
    "chemin": [
     "Pays"
    ],
    "type": "string",
    "libelle": "Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement_No",
    "liste": null,
    "chemin": [
     "TermeDePaiement_No"
    ],
    "type": "string",
    "libelle": "Payment Term Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCompteGLAchat",
    "liste": null,
    "chemin": [
     "NoCompteGLAchat"
    ],
    "type": "string",
    "libelle": "Purchase GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NomPersonneContact",
    "liste": null,
    "chemin": [
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SiteWeb",
    "liste": null,
    "chemin": [
     "SiteWeb"
    ],
    "type": "string",
    "libelle": "Website",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Langue",
    "liste": null,
    "chemin": [
     "Langue"
    ],
    "type": "string",
    "libelle": "Language",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Adresse"
    ],
    "type": "string",
    "libelle": "Main Email Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_Desc",
    "liste": null,
    "chemin": [
     "EmailPrincipal_Desc"
    ],
    "type": "string",
    "libelle": "Main Email Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmailPrincipal_EstPublicite",
    "liste": null,
    "chemin": [
     "EmailPrincipal_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Main Email Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_Adresse",
    "liste": null,
    "chemin": [
     "Email2_Adresse"
    ],
    "type": "string",
    "libelle": "Email 2 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_Desc",
    "liste": null,
    "chemin": [
     "Email2_Desc"
    ],
    "type": "string",
    "libelle": "Email 2 Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email2_EstPublicite",
    "liste": null,
    "chemin": [
     "Email2_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Email 2 Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_Adresse",
    "liste": null,
    "chemin": [
     "Email3_Adresse"
    ],
    "type": "string",
    "libelle": "Email 3 Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_Desc",
    "liste": null,
    "chemin": [
     "Email3_Desc"
    ],
    "type": "string",
    "libelle": "Email 3 Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Email3_EstPublicite",
    "liste": null,
    "chemin": [
     "Email3_EstPublicite"
    ],
    "type": "boolean",
    "libelle": "Email 3 Receives Marketing",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantNom",
    "liste": null,
    "chemin": [
     "RepresentantNom"
    ],
    "type": "string",
    "libelle": "Representative Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantEmail",
    "liste": null,
    "chemin": [
     "RepresentantEmail"
    ],
    "type": "string",
    "libelle": "Representative Email",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantTelephone",
    "liste": null,
    "chemin": [
     "RepresentantTelephone"
    ],
    "type": "string",
    "libelle": "Representative Phone",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "RepresentantTelephoneExt",
    "liste": null,
    "chemin": [
     "RepresentantTelephoneExt"
    ],
    "type": "string",
    "libelle": "Representative Phone Extension",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InternalNotes",
    "liste": null,
    "chemin": [
     "InternalNotes"
    ],
    "type": "string",
    "libelle": "Internal Notes",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoEnregistrementTaxeFederale",
    "liste": null,
    "chemin": [
     "NoEnregistrementTaxeFederale"
    ],
    "type": "string",
    "libelle": "Federal Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoEnregistrementTaxeProvinciale",
    "liste": null,
    "chemin": [
     "NoEnregistrementTaxeProvinciale"
    ],
    "type": "string",
    "libelle": "Provincial Tax Registration Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Province",
    "liste": null,
    "chemin": [
     "Province"
    ],
    "type": "string",
    "libelle": "Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ExpenseAccountNumber",
    "liste": null,
    "chemin": [
     "ExpenseAccountNumber"
    ],
    "type": "string",
    "libelle": "Expense Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListeTelephonique__Numero",
    "liste": "ListeTelephonique",
    "chemin": [
     "Numero"
    ],
    "type": "string",
    "libelle": "Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NomFournisseur",
    "type": "string",
    "libelle": "Supplier Name"
   },
   {
    "cle": "FicheNomComplet",
    "type": "string",
    "libelle": "Full Name"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "Addresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "cle": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "cle": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "cle": "Pays",
    "type": "string",
    "libelle": "Country"
   },
   {
    "cle": "MRC",
    "type": "string",
    "libelle": "Regional County (MRC)"
   },
   {
    "cle": "NomPersonneContact",
    "type": "string",
    "libelle": "Contact Name"
   },
   {
    "cle": "SiteWeb",
    "type": "string",
    "libelle": "Website"
   },
   {
    "cle": "EmailPrincipal_Adresse",
    "type": "string",
    "libelle": "Main Email Address"
   },
   {
    "cle": "EmailPrincipal_Desc",
    "type": "string",
    "libelle": "Main Email Description"
   },
   {
    "cle": "EmailPrincipal_EstDepotElectronique",
    "type": "boolean",
    "libelle": "Main Email Receives Deposit Notices"
   },
   {
    "cle": "EmailPrincipal_EstPublicite",
    "type": "boolean",
    "libelle": "Main Email Receives Marketing"
   },
   {
    "cle": "Email2_Adresse",
    "type": "string",
    "libelle": "Email 2 Address"
   },
   {
    "cle": "Email2_Desc",
    "type": "string",
    "libelle": "Email 2 Description"
   },
   {
    "cle": "Email2_EstDepotElectronique",
    "type": "boolean",
    "libelle": "Email 2 Receives Deposit Notices"
   },
   {
    "cle": "Email2_EstPublicite",
    "type": "boolean",
    "libelle": "Email 2 Receives Marketing"
   },
   {
    "cle": "Email3_Adresse",
    "type": "string",
    "libelle": "Email 3 Address"
   },
   {
    "cle": "Email3_Desc",
    "type": "string",
    "libelle": "Email 3 Description"
   },
   {
    "cle": "Email3_EstDepotElectronique",
    "type": "boolean",
    "libelle": "Email 3 Receives Deposit Notices"
   },
   {
    "cle": "Email3_EstPublicite",
    "type": "boolean",
    "libelle": "Email 3 Receives Marketing"
   },
   {
    "cle": "RepresentantNom",
    "type": "string",
    "libelle": "Representative Name"
   },
   {
    "cle": "RepresentantEmail",
    "type": "string",
    "libelle": "Representative Email"
   },
   {
    "cle": "RepresentantTelephone",
    "type": "string",
    "libelle": "Representative Phone"
   },
   {
    "cle": "RepresentantTelephoneExt",
    "type": "string",
    "libelle": "Representative Phone Extension"
   },
   {
    "cle": "ComptePayable",
    "type": "string",
    "libelle": "Payable Account"
   },
   {
    "cle": "CompteRecevableNo",
    "type": "string",
    "libelle": "Receivable Account Number"
   },
   {
    "cle": "NoEnregistrementTaxeFederale",
    "type": "string",
    "libelle": "Federal Tax Registration Number"
   },
   {
    "cle": "NoEnregistrementTaxeProvinciale",
    "type": "string",
    "libelle": "Provincial Tax Registration Number"
   },
   {
    "cle": "NoCompteGLAchat",
    "type": "string",
    "libelle": "Purchase GL Account Number"
   },
   {
    "cle": "NoCompteGLAchat_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Purchase GL Account Source System ID"
   },
   {
    "cle": "ExpenseAccountNumber",
    "type": "string",
    "libelle": "Expense Account Number"
   },
   {
    "cle": "ExpenseAccountErpInternalId",
    "type": "string",
    "libelle": "Expense Account Internal ID"
   },
   {
    "cle": "FournisseurPayerA_No",
    "type": "string",
    "libelle": "Pay To Supplier Number"
   },
   {
    "cle": "FournisseurPayerA_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Pay To Supplier Source System ID"
   },
   {
    "cle": "NoClientLiaison",
    "type": "string",
    "libelle": "Linked Customer Number"
   },
   {
    "cle": "TermeDePaiement_No",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "cle": "TermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "cle": "Projet_No",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "Projet_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Project Source System ID"
   },
   {
    "cle": "Langue",
    "type": "string",
    "libelle": "Language"
   },
   {
    "cle": "DeviseParDefaut",
    "type": "string",
    "libelle": "Default Currency"
   },
   {
    "cle": "InternalNotes",
    "type": "string",
    "libelle": "Internal Notes"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "SupplierProduct",
  "un": "Supplier Product",
  "des": "Supplier Products",
  "cle": "NoProduit_Fournisseur",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": true,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoProduit_Fournisseur",
    "type": "string",
    "libelle": "Supplier Product Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "No_Fournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "CodeUPC_Fournisseur",
    "type": "string",
    "libelle": "Supplier UPC Code"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProduit_Fournisseur",
    "liste": null,
    "chemin": [
     "NoProduit_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "No_Fournisseur",
    "liste": null,
    "chemin": [
     "No_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource_Fournisseur",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUPC_Fournisseur",
    "liste": null,
    "chemin": [
     "CodeUPC_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier UPC Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUnite_Court",
    "liste": null,
    "chemin": [
     "CodeUnite_Court"
    ],
    "type": "string",
    "libelle": "Unit Code (Short)",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUnite_Long",
    "liste": null,
    "chemin": [
     "CodeUnite_Long"
    ],
    "type": "string",
    "libelle": "Unit Code (Long)",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "prix_ProchainCoutant",
    "liste": null,
    "chemin": [
     "prix_ProchainCoutant"
    ],
    "type": "number",
    "libelle": "Next Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Qte_Economique",
    "liste": null,
    "chemin": [
     "Qte_Economique"
    ],
    "type": "number",
    "libelle": "Economic Order Quantity",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProduit_Fournisseur",
    "liste": null,
    "chemin": [
     "NoProduit_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "No_Fournisseur",
    "liste": null,
    "chemin": [
     "No_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource_Fournisseur",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUPC_Fournisseur",
    "liste": null,
    "chemin": [
     "CodeUPC_Fournisseur"
    ],
    "type": "string",
    "libelle": "Supplier UPC Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUnite_Court",
    "liste": null,
    "chemin": [
     "CodeUnite_Court"
    ],
    "type": "string",
    "libelle": "Unit Code (Short)",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUnite_Long",
    "liste": null,
    "chemin": [
     "CodeUnite_Long"
    ],
    "type": "string",
    "libelle": "Unit Code (Long)",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "prix_ProchainCoutant",
    "liste": null,
    "chemin": [
     "prix_ProchainCoutant"
    ],
    "type": "number",
    "libelle": "Next Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Qte_Economique",
    "liste": null,
    "chemin": [
     "Qte_Economique"
    ],
    "type": "number",
    "libelle": "Economic Order Quantity",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "CodeUPC_Fournisseur",
    "type": "string",
    "libelle": "Supplier UPC Code"
   },
   {
    "cle": "CodeUnite_Court",
    "type": "string",
    "libelle": "Unit Code (Short)"
   },
   {
    "cle": "CodeUnite_Long",
    "type": "string",
    "libelle": "Unit Code (Long)"
   },
   {
    "cle": "prix_ProchainCoutant",
    "type": "number",
    "libelle": "Next Cost"
   },
   {
    "cle": "Qte_Economique",
    "type": "number",
    "libelle": "Economic Order Quantity"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoUniqueSystemeSource_Fournisseur",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "cle": "No_Fournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "NoProduit_Fournisseur",
    "type": "string",
    "libelle": "Supplier Product Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "SupplierOrder",
  "un": "Purchase Order",
  "des": "Purchase Orders",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": "Facture",
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "nom": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "nom": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "nom": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "InfoClientFacturerA.NoClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Number"
   },
   {
    "nom": "InfoClientLivrerA.NoClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Number"
   },
   {
    "nom": "InfoClientLivrerA.NomClient",
    "type": "string",
    "libelle": "Ship To Customer: Customer Name"
   },
   {
    "nom": "InfoClientLivrerA.Province",
    "type": "string",
    "libelle": "Ship To Customer: Province"
   },
   {
    "nom": "InfoClientLivrerA.Ville",
    "type": "string",
    "libelle": "Ship To Customer: City"
   },
   {
    "nom": "InfoClientLivrerA.Adresse",
    "type": "string",
    "libelle": "Ship To Customer: Address"
   }
  ],
  "expand": [
   {
    "nom": "ListeReglement",
    "libelle": "Payments"
   },
   {
    "nom": "ProductGroup_PurchaseGlAccount",
    "libelle": "Product Group Purchase GL Account"
   }
  ],
  "champsCreer": [
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": true,
    "requisPour": [
     "Acomba"
    ]
   },
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateExpirationDocument",
    "liste": null,
    "chemin": [
     "DateExpirationDocument"
    ],
    "type": "date",
    "libelle": "Document Expiry Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeDoc",
    "liste": null,
    "chemin": [
     "TypeDoc"
    ],
    "type": "string",
    "libelle": "Document Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateExpirationDocument",
    "liste": null,
    "chemin": [
     "DateExpirationDocument"
    ],
    "type": "date",
    "libelle": "Document Expiry Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProjet",
    "liste": null,
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Ship To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NomPersonneContact",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NomPersonneContact"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Contact Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoGroupeProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoGroupeProduit"
    ],
    "type": "string",
    "libelle": "Product Group Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixOrig",
    "liste": "LigneFacture",
    "chemin": [
     "PrixOrig"
    ],
    "type": "number",
    "libelle": "Original Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixCoutant",
    "liste": "LigneFacture",
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__MontantRabais_pct",
    "liste": "LigneFacture",
    "chemin": [
     "MontantRabais_pct"
    ],
    "type": "number",
    "libelle": "Discount Percent",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "Fournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "cle": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "EmployeResponsable_No",
    "type": "string",
    "libelle": "Responsible Employee Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "DateExpirationDocument",
    "type": "date",
    "libelle": "Document Expiry Date"
   }
  ]
 },
 {
  "entite": "SupplierOrderReceipt",
  "un": "Purchase Order Receipt",
  "des": "Purchase Order Receipts",
  "cle": null,
  "lire": false,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [
   {
    "cle": "SupplierOrderNumberReference",
    "liste": null,
    "chemin": [
     "SupplierOrderNumberReference"
    ],
    "type": "string",
    "libelle": "Supplier Order Number Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SupplierNumberReference",
    "liste": null,
    "chemin": [
     "SupplierNumberReference"
    ],
    "type": "string",
    "libelle": "Supplier Number Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ReceiptDate",
    "liste": null,
    "chemin": [
     "ReceiptDate"
    ],
    "type": "date",
    "libelle": "Receipt Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ReceiptLines__LineNumber",
    "liste": "ReceiptLines",
    "chemin": [
     "LineNumber"
    ],
    "type": "integer",
    "libelle": "Line Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ReceiptLines__ProductNumber",
    "liste": "ReceiptLines",
    "chemin": [
     "ProductNumber"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ReceiptLines__QuantityReceived",
    "liste": "ReceiptLines",
    "chemin": [
     "QuantityReceived"
    ],
    "type": "number",
    "libelle": "Quantity Received",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "SupplierOrderNumberReference",
    "type": "string",
    "libelle": "Supplier Order Number Reference"
   },
   {
    "cle": "ReceiptDate",
    "type": "date",
    "libelle": "Receipt Date"
   },
   {
    "cle": "Id",
    "type": "string",
    "libelle": "ID"
   },
   {
    "cle": "IssueDate",
    "type": "date",
    "libelle": "Issue Date"
   },
   {
    "cle": "Note",
    "type": "string",
    "libelle": "Note"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "SupplierNumberReference",
    "type": "string",
    "libelle": "Supplier Number Reference"
   },
   {
    "cle": "ShippingReference",
    "type": "string",
    "libelle": "Shipping Reference"
   },
   {
    "cle": "IsComplete",
    "type": "boolean",
    "libelle": "Is Complete"
   },
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   }
  ]
 },
 {
  "entite": "SupplierInvoice",
  "un": "Supplier Invoice",
  "des": "Supplier Invoices",
  "cle": "NoFacture",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": "DateFacture",
  "recherche": [
   {
    "nom": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "SousTypeTransaction",
    "type": "string",
    "libelle": "Transaction Subtype"
   },
   {
    "nom": "Fournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "nom": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "nom": "InfoClientFacturerA.NoClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Number"
   },
   {
    "nom": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "nom": "Devise",
    "type": "string",
    "libelle": "Currency"
   },
   {
    "nom": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "nom": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "nom": "InfoClientFacturerA.NomClient",
    "type": "string",
    "libelle": "Bill To Customer: Customer Name"
   }
  ],
  "expand": [
   {
    "nom": "AccountPayableSettings",
    "libelle": "Account Payable Settings"
   },
   {
    "nom": "ListeReglementFournisseur",
    "libelle": "Supplier Payments"
   },
   {
    "nom": "InfoClientFacturerA",
    "libelle": "Bill To Customer"
   },
   {
    "nom": "TermeDePaiement",
    "libelle": "Payment Term"
   },
   {
    "nom": "LigneFacture",
    "libelle": "Lines"
   }
  ],
  "champsCreer": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "Fournisseur_No",
    "liste": null,
    "chemin": [
     "Fournisseur_No"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTypeTransaction",
    "liste": null,
    "chemin": [
     "SousTypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Subtype",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ComptePayable_No",
    "liste": null,
    "chemin": [
     "ComptePayable_No"
    ],
    "type": "string",
    "libelle": "Payable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Fournisseur_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "Fournisseur_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Supplier Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmployeResponsable_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "EmployeResponsable_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Responsible Employee Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoteGlobaleExterne01",
    "liste": null,
    "chemin": [
     "NoteGlobaleExterne01"
    ],
    "type": "string",
    "libelle": "External Note",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Devise",
    "liste": null,
    "chemin": [
     "Devise"
    ],
    "type": "string",
    "libelle": "Currency",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__TypeTerme",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Payment Term: Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Province",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Province"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NomClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NomClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__Montant_TotalLigne",
    "liste": "LigneFacture",
    "chemin": [
     "Montant_TotalLigne"
    ],
    "type": "number",
    "libelle": "Line Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "GL Account Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoLigneFacture",
    "liste": "LigneFacture",
    "chemin": [
     "NoLigneFacture"
    ],
    "type": "integer",
    "libelle": "Line Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteCommande",
    "liste": "LigneFacture",
    "chemin": [
     "QteCommande"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoGroupeTaxe",
    "liste": "LigneFacture",
    "chemin": [
     "NoGroupeTaxe"
    ],
    "type": "string",
    "libelle": "Tax Group Number",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoFacture",
    "liste": null,
    "chemin": [
     "NoFacture"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateFacture",
    "liste": null,
    "chemin": [
     "DateFacture"
    ],
    "type": "date",
    "libelle": "Invoice Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TotalFacture",
    "liste": null,
    "chemin": [
     "TotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTotalFacture",
    "liste": null,
    "chemin": [
     "SousTotalFacture"
    ],
    "type": "number",
    "libelle": "Invoice Subtotal",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SousTypeTransaction",
    "liste": null,
    "chemin": [
     "SousTypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Subtype",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Reference",
    "liste": null,
    "chemin": [
     "Référence"
    ],
    "type": "string",
    "libelle": "Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ComptePayable_No",
    "liste": null,
    "chemin": [
     "ComptePayable_No"
    ],
    "type": "string",
    "libelle": "Payable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientLivrerA__NoClient",
    "liste": null,
    "chemin": [
     "InfoClientLivrerA",
     "NoClient"
    ],
    "type": "string",
    "libelle": "Ship To Customer: Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoCommandeReference",
    "liste": null,
    "chemin": [
     "NoCommandeRéférence"
    ],
    "type": "string",
    "libelle": "Reference Order Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmployeResponsable_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "EmployeResponsable_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Responsible Employee Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NoTermeDePaiement_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NoTermeDePaiement_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "FraisDeTransport",
    "liste": null,
    "chemin": [
     "FraisDeTransport"
    ],
    "type": "number",
    "libelle": "Shipping Charges",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoteGlobaleExterne01",
    "liste": null,
    "chemin": [
     "NoteGlobaleExterne01"
    ],
    "type": "string",
    "libelle": "External Note",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Devise",
    "liste": null,
    "chemin": [
     "Devise"
    ],
    "type": "string",
    "libelle": "Currency",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term: Payment Term Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TermeDePaiement__TypeTerme",
    "liste": null,
    "chemin": [
     "TermeDePaiement",
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Payment Term: Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CompteRecevable_No",
    "liste": null,
    "chemin": [
     "CompteRecevable_No"
    ],
    "type": "string",
    "libelle": "Receivable Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Adresse",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Adresse"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Address",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Ville",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Ville"
    ],
    "type": "string",
    "libelle": "Bill To Customer: City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__CodePostal",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "CodePostal"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Province",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Province"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "InfoClientFacturerA__Pays",
    "liste": null,
    "chemin": [
     "InfoClientFacturerA",
     "Pays"
    ],
    "type": "string",
    "libelle": "Bill To Customer: Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__PrixFinal",
    "liste": "LigneFacture",
    "chemin": [
     "PrixFinal"
    ],
    "type": "number",
    "libelle": "Final Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__DescriptionLigne",
    "liste": "LigneFacture",
    "chemin": [
     "DescriptionLigne"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL"
    ],
    "type": "string",
    "libelle": "GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__QteFacture",
    "liste": "LigneFacture",
    "chemin": [
     "QteFacture"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoProjet",
    "liste": "LigneFacture",
    "chemin": [
     "NoProjet"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__strNoProduit",
    "liste": "LigneFacture",
    "chemin": [
     "strNoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__Montant_TotalLigne",
    "liste": "LigneFacture",
    "chemin": [
     "Montant_TotalLigne"
    ],
    "type": "number",
    "libelle": "Line Total",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__NoCompteGL_NoUniqueSystemeSource",
    "liste": "LigneFacture",
    "chemin": [
     "NoCompteGL_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "GL Account Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LigneFacture__TypeLigne",
    "liste": "LigneFacture",
    "chemin": [
     "TypeLigne"
    ],
    "type": "string",
    "libelle": "Line Type",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoFacture",
    "type": "string",
    "libelle": "Invoice Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "TypeDoc",
    "type": "string",
    "libelle": "Document Type"
   },
   {
    "cle": "Référence",
    "type": "string",
    "libelle": "Reference"
   },
   {
    "cle": "NoAutorisation",
    "type": "string",
    "libelle": "Authorization Number"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "DateFacture",
    "type": "date",
    "libelle": "Invoice Date"
   },
   {
    "cle": "CodeUsagerCreation",
    "type": "string",
    "libelle": "Created By User Code"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "SousTypeTransaction",
    "type": "string",
    "libelle": "Transaction Subtype"
   },
   {
    "cle": "NoteGlobaleExterne01",
    "type": "string",
    "libelle": "External Note"
   },
   {
    "cle": "EstInversee",
    "type": "boolean",
    "libelle": "Is Reversed"
   },
   {
    "cle": "RaisonInversement",
    "type": "string",
    "libelle": "Reversal Reason"
   },
   {
    "cle": "ReferenceInversement",
    "type": "string",
    "libelle": "Reversal Reference"
   },
   {
    "cle": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "Fournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NoProjet_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Project Source System ID"
   },
   {
    "cle": "EmployeResponsable_No",
    "type": "string",
    "libelle": "Responsible Employee Number"
   },
   {
    "cle": "EmployeResponsable_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Responsible Employee Source System ID"
   },
   {
    "cle": "TotalFacture",
    "type": "number",
    "libelle": "Invoice Total"
   },
   {
    "cle": "SousTotalFacture",
    "type": "number",
    "libelle": "Invoice Subtotal"
   },
   {
    "cle": "MontantNonPaye",
    "type": "number",
    "libelle": "Unpaid Amount"
   },
   {
    "cle": "FraisDeTransport",
    "type": "number",
    "libelle": "Shipping Charges"
   },
   {
    "cle": "Montant_Retrait",
    "type": "number",
    "libelle": "Withdrawal Amount"
   },
   {
    "cle": "Montant_ChangeRemit",
    "type": "number",
    "libelle": "Change Given Amount"
   },
   {
    "cle": "Montant_Depot",
    "type": "number",
    "libelle": "Deposit Amount"
   },
   {
    "cle": "Montant_MonnaieRecu",
    "type": "number",
    "libelle": "Cash Received Amount"
   },
   {
    "cle": "boolUtiliserMontantMonnaieRecu",
    "type": "boolean",
    "libelle": "Use Cash Received Amount"
   },
   {
    "cle": "Devise",
    "type": "string",
    "libelle": "Currency"
   },
   {
    "cle": "ComptePayable_No",
    "type": "string",
    "libelle": "Payable Account Number"
   },
   {
    "cle": "CompteRecevable_No",
    "type": "string",
    "libelle": "Receivable Account Number"
   },
   {
    "cle": "OptionsTaxesForcees",
    "type": "string",
    "libelle": "Forced Tax Options"
   },
   {
    "cle": "TermePaiement",
    "type": "string",
    "libelle": "Payment Term"
   },
   {
    "cle": "NoCommandeRéférence",
    "type": "string",
    "libelle": "Reference Order Number"
   },
   {
    "cle": "NoCommandeRéférence_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Reference Order Source System ID"
   },
   {
    "cle": "NoSoumissionRéférence",
    "type": "string",
    "libelle": "Reference Quote Number"
   },
   {
    "cle": "NoSoumissionRéférence_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Reference Quote Source System ID"
   },
   {
    "cle": "NoLivraison01Référence",
    "type": "string",
    "libelle": "Reference Delivery Number"
   },
   {
    "cle": "NoLivraison01Référence_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Reference Delivery Source System ID"
   },
   {
    "cle": "NoFacture01Référence",
    "type": "string",
    "libelle": "Reference Invoice Number"
   },
   {
    "cle": "NoFacture01Référence_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Reference Invoice Source System ID"
   },
   {
    "cle": "DateExpirationDocument",
    "type": "date",
    "libelle": "Document Expiry Date"
   },
   {
    "cle": "NbLignes",
    "type": "integer",
    "libelle": "Line Count"
   },
   {
    "cle": "NbLignes_DocumentOriginal",
    "type": "integer",
    "libelle": "Original Document Line Count"
   },
   {
    "cle": "ctrl_Update_AncienNombreLigne",
    "type": "integer",
    "libelle": "Previous Line Count (Update Control)"
   },
   {
    "cle": "ctrl_InfoCreation_NomUsagerWindows",
    "type": "string",
    "libelle": "Created By Windows User"
   },
   {
    "cle": "ctrl_InfoCreation_NomLogiciel",
    "type": "string",
    "libelle": "Created By Software"
   },
   {
    "cle": "ctrl_InfoCreation_NomPoste",
    "type": "string",
    "libelle": "Created On Workstation"
   },
   {
    "cle": "ctrl_NoDocumentLocal",
    "type": "string",
    "libelle": "Local Document Number"
   }
  ]
 },
 {
  "entite": "SupplierInvoicePayment",
  "un": "Supplier Payment",
  "des": "Supplier Payments",
  "cle": "NumeroPaiement",
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Date_FicheDerniereModification",
  "dateDoc": "DatePaiement",
  "recherche": [
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "TypePaiement",
    "type": "string",
    "libelle": "Payment Type"
   },
   {
    "nom": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "Fournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "nom": "ReferencePaiement",
    "type": "string",
    "libelle": "Payment Reference"
   },
   {
    "nom": "DatePaiement",
    "type": "date",
    "libelle": "Payment Date"
   },
   {
    "nom": "NoCompteGLBanque",
    "type": "string",
    "libelle": "Bank GL Account Number"
   },
   {
    "nom": "TotalPaiement",
    "type": "number",
    "libelle": "Payment Total"
   }
  ],
  "expand": [
   {
    "nom": "Liste_PaiementFacture",
    "libelle": "Invoice Payments"
   },
   {
    "nom": "ListePaiement",
    "libelle": "Payments"
   }
  ],
  "champsCreer": [
   {
    "cle": "Fournisseur_No",
    "liste": null,
    "chemin": [
     "Fournisseur_No"
    ],
    "type": "string",
    "libelle": "Supplier Number",
    "requis": true,
    "requisPour": [
     "Acomba",
     "Acomba Go",
     "Sage 50"
    ]
   },
   {
    "cle": "DatePaiement",
    "liste": null,
    "chemin": [
     "DatePaiement"
    ],
    "type": "date",
    "libelle": "Payment Date",
    "requis": false,
    "requisPour": [
     "Acomba Go",
     "Sage 50"
    ]
   },
   {
    "cle": "TypePaiement",
    "liste": null,
    "chemin": [
     "TypePaiement"
    ],
    "type": "string",
    "libelle": "Payment Type",
    "requis": false,
    "requisPour": [
     "Acomba"
    ]
   },
   {
    "cle": "NoCompteGLBanque",
    "liste": null,
    "chemin": [
     "NoCompteGLBanque"
    ],
    "type": "string",
    "libelle": "Bank GL Account Number",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Sage 50"
    ]
   },
   {
    "cle": "TotalPaiement",
    "liste": null,
    "chemin": [
     "TotalPaiement"
    ],
    "type": "number",
    "libelle": "Payment Total",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Sage 50"
    ]
   },
   {
    "cle": "TotalEscompte",
    "liste": null,
    "chemin": [
     "TotalEscompte"
    ],
    "type": "number",
    "libelle": "Discount Total",
    "requis": false,
    "requisPour": [
     "Acomba"
    ]
   },
   {
    "cle": "Fournisseur_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "Fournisseur_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Supplier Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NumeroPaiement",
    "liste": null,
    "chemin": [
     "NumeroPaiement"
    ],
    "type": "string",
    "libelle": "Payment Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ReferencePaiement",
    "liste": null,
    "chemin": [
     "ReferencePaiement"
    ],
    "type": "string",
    "libelle": "Payment Reference",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DescriptionPaiement",
    "liste": null,
    "chemin": [
     "DescriptionPaiement"
    ],
    "type": "string",
    "libelle": "Payment Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListePaiement__ModePaiement",
    "liste": "ListePaiement",
    "chemin": [
     "ModePaiement"
    ],
    "type": "string",
    "libelle": "Payment Method",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ListePaiement__dbl_MontantPaiement",
    "liste": "ListePaiement",
    "chemin": [
     "dbl_MontantPaiement"
    ],
    "type": "number",
    "libelle": "Payment Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__Facture_No",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "Facture_No"
    ],
    "type": "string",
    "libelle": "Invoice Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__Facture_NoUniqueSystemeSource",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "Facture_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Invoice Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__TypeTransaction",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "TypeTransaction"
    ],
    "type": "string",
    "libelle": "Transaction Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__dbl_MontantDuPaiement",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "dbl_MontantDuPaiement"
    ],
    "type": "number",
    "libelle": "Payment Amount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Liste_PaiementFacture__dbl_MontantEscompte",
    "liste": "Liste_PaiementFacture",
    "chemin": [
     "dbl_MontantEscompte"
    ],
    "type": "number",
    "libelle": "Discount Amount",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NumeroPaiement",
    "type": "string",
    "libelle": "Payment Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "Fournisseur_No",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "Fournisseur_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Supplier Source System ID"
   },
   {
    "cle": "DatePaiement",
    "type": "date",
    "libelle": "Payment Date"
   },
   {
    "cle": "DateNotification",
    "type": "date",
    "libelle": "Notification Date"
   },
   {
    "cle": "TotalPaiement",
    "type": "number",
    "libelle": "Payment Total"
   },
   {
    "cle": "TotalEscompte",
    "type": "number",
    "libelle": "Discount Total"
   },
   {
    "cle": "ReferencePaiement",
    "type": "string",
    "libelle": "Payment Reference"
   },
   {
    "cle": "DescriptionPaiement",
    "type": "string",
    "libelle": "Payment Description"
   },
   {
    "cle": "TypePaiement",
    "type": "string",
    "libelle": "Payment Type"
   },
   {
    "cle": "NoCompteGLBanque",
    "type": "string",
    "libelle": "Bank GL Account Number"
   },
   {
    "cle": "BankInfo_InstitutionNumber",
    "type": "string",
    "libelle": "Bank Institution Number"
   },
   {
    "cle": "BankInfo_BranchNumber",
    "type": "string",
    "libelle": "Bank Branch Number"
   },
   {
    "cle": "BankInfo_AccountNumber",
    "type": "string",
    "libelle": "Bank Account Number"
   },
   {
    "cle": "Recevable",
    "type": "integer",
    "libelle": "Receivable"
   },
   {
    "cle": "Date_FicheDerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "AccountPayableSettings",
  "un": "Payable Settings",
  "des": "Payable Settings",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   }
  ],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   },
   {
    "cle": "Name",
    "type": "string",
    "libelle": "Name"
   },
   {
    "cle": "DefaultGLAccountNumber",
    "type": "string",
    "libelle": "Default GL Account Number"
   },
   {
    "cle": "DefaultGLAccountErpInternalId",
    "type": "string",
    "libelle": "Default GL Account Erp Internal ID"
   },
   {
    "cle": "FreightGLAccountNumber",
    "type": "string",
    "libelle": "Freight GL Account Number"
   },
   {
    "cle": "FreightGLAccountErpInternalId",
    "type": "string",
    "libelle": "Freight GL Account Erp Internal ID"
   },
   {
    "cle": "DiscountGLAccountNumber",
    "type": "string",
    "libelle": "Discount GL Account Number"
   },
   {
    "cle": "DiscountGLAccountErpInternalId",
    "type": "string",
    "libelle": "Discount GL Account Erp Internal ID"
   }
  ]
 },
 {
  "entite": "SupplierPaymentTerm",
  "un": "Supplier Payment Term",
  "des": "Supplier Payment Terms",
  "cle": "NoTermeDePaiement",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "nom": "NoTermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "nom": "NomTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Name"
   },
   {
    "nom": "TypeTerme",
    "type": "string",
    "libelle": "Term Type"
   },
   {
    "nom": "EscompteJour_Escompte",
    "type": "number",
    "libelle": "Early Payment Discount"
   },
   {
    "nom": "EscompteJour_NbJour",
    "type": "integer",
    "libelle": "Early Payment Discount Days"
   },
   {
    "nom": "EscompteJour_NbJourMax",
    "type": "integer",
    "libelle": "Payment Due Days"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term Name",
    "requis": true,
    "requisPour": [
     "Acomba Go"
    ]
   },
   {
    "cle": "TypeTerme",
    "liste": null,
    "chemin": [
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_Escompte",
    "liste": null,
    "chemin": [
     "EscompteJour_Escompte"
    ],
    "type": "number",
    "libelle": "Early Payment Discount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_NbJour",
    "liste": null,
    "chemin": [
     "EscompteJour_NbJour"
    ],
    "type": "integer",
    "libelle": "Early Payment Discount Days",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NomTermeDePaiement",
    "liste": null,
    "chemin": [
     "NomTermeDePaiement"
    ],
    "type": "string",
    "libelle": "Payment Term Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TypeTerme",
    "liste": null,
    "chemin": [
     "TypeTerme"
    ],
    "type": "string",
    "libelle": "Term Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_Escompte",
    "liste": null,
    "chemin": [
     "EscompteJour_Escompte"
    ],
    "type": "number",
    "libelle": "Early Payment Discount",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EscompteJour_NbJour",
    "liste": null,
    "chemin": [
     "EscompteJour_NbJour"
    ],
    "type": "integer",
    "libelle": "Early Payment Discount Days",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Number"
   },
   {
    "cle": "NoTermeDePaiement_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Payment Term Source System ID"
   },
   {
    "cle": "NomTermeDePaiement",
    "type": "string",
    "libelle": "Payment Term Name"
   },
   {
    "cle": "TypeTerme",
    "type": "string",
    "libelle": "Term Type"
   },
   {
    "cle": "EscompteJour_Escompte",
    "type": "number",
    "libelle": "Early Payment Discount"
   },
   {
    "cle": "EscompteJour_NbJour",
    "type": "integer",
    "libelle": "Early Payment Discount Days"
   },
   {
    "cle": "EscompteJour_NbJourMax",
    "type": "integer",
    "libelle": "Payment Due Days"
   }
  ]
 },
 {
  "entite": "Product",
  "un": "Product",
  "des": "Products",
  "cle": "NoProduit",
  "lire": true,
  "creer": true,
  "modifier": true,
  "enveloppe": null,
  "upsertAcomba": true,
  "cleDansCorps": true,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoProduit",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "CodeUPC1",
    "type": "string",
    "libelle": "UPC Code"
   },
   {
    "nom": "Description1",
    "type": "string",
    "libelle": "Description 1"
   },
   {
    "nom": "GroupeProduit.CodeGroupe",
    "type": "string",
    "libelle": "Product Group: Group Code"
   },
   {
    "nom": "Description_Courte1",
    "type": "string",
    "libelle": "Short Description 1"
   },
   {
    "nom": "Description_Courte2",
    "type": "string",
    "libelle": "Short Description 2"
   },
   {
    "nom": "Inventaire_Localisation",
    "type": "string",
    "libelle": "Inventory Location"
   },
   {
    "nom": "NoProduit_Fournisseur",
    "type": "string",
    "libelle": "Supplier Product Number"
   },
   {
    "nom": "No_Fournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "nom": "Inventaire_QteEnCommande",
    "type": "number",
    "libelle": "Quantity On Customer Order"
   },
   {
    "nom": "Inventaire_QteEnMain",
    "type": "number",
    "libelle": "Quantity On Hand"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoProduit",
    "liste": null,
    "chemin": [
     "NoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "Description1",
    "liste": null,
    "chemin": [
     "Description1"
    ],
    "type": "string",
    "libelle": "Description 1",
    "requis": false,
    "requisPour": [
     "Acomba",
     "Acomba Go"
    ]
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUPC1",
    "liste": null,
    "chemin": [
     "CodeUPC1"
    ],
    "type": "string",
    "libelle": "UPC Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__CodeGroupe",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "CodeGroupe"
    ],
    "type": "string",
    "libelle": "Product Group: Group Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix1",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix1"
    ],
    "type": "number",
    "libelle": "Selling Price 1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix2",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix2"
    ],
    "type": "number",
    "libelle": "Selling Price 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix3",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix3"
    ],
    "type": "number",
    "libelle": "Selling Price 3",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix4",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix4"
    ],
    "type": "number",
    "libelle": "Selling Price 4",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix5",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix5"
    ],
    "type": "number",
    "libelle": "Selling Price 5",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixCoutant_DernierCoutant",
    "liste": null,
    "chemin": [
     "PrixCoutant_DernierCoutant"
    ],
    "type": "number",
    "libelle": "Last Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteMininum",
    "liste": null,
    "chemin": [
     "Inventaire_QteMininum"
    ],
    "type": "number",
    "libelle": "Minimum Quantity",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteMaximum",
    "liste": null,
    "chemin": [
     "Inventaire_QteMaximum"
    ],
    "type": "number",
    "libelle": "Maximum Quantity",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description2",
    "liste": null,
    "chemin": [
     "Description2"
    ],
    "type": "string",
    "libelle": "Description 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Commentaire",
    "liste": null,
    "chemin": [
     "Commentaire"
    ],
    "type": "string",
    "libelle": "Comment",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixCoutant_CoutantMoyen",
    "liste": null,
    "chemin": [
     "PrixCoutant_CoutantMoyen"
    ],
    "type": "number",
    "libelle": "Average Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteEnMain",
    "liste": null,
    "chemin": [
     "Inventaire_QteEnMain"
    ],
    "type": "number",
    "libelle": "Quantity On Hand",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_Localisation",
    "liste": null,
    "chemin": [
     "Inventaire_Localisation"
    ],
    "type": "string",
    "libelle": "Inventory Location",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__NoCompteGL_Vente",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "NoCompteGL_Vente"
    ],
    "type": "string",
    "libelle": "Product Group: Sales GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__NoCompteGL_Achat",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "NoCompteGL_Achat"
    ],
    "type": "string",
    "libelle": "Product Group: Purchase GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [
   {
    "cle": "NoProduit",
    "liste": null,
    "chemin": [
     "NoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EstActif",
    "liste": null,
    "chemin": [
     "EstActif"
    ],
    "type": "boolean",
    "libelle": "Is Active",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CodeUPC1",
    "liste": null,
    "chemin": [
     "CodeUPC1"
    ],
    "type": "string",
    "libelle": "UPC Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description1",
    "liste": null,
    "chemin": [
     "Description1"
    ],
    "type": "string",
    "libelle": "Description 1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__CodeGroupe",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "CodeGroupe"
    ],
    "type": "string",
    "libelle": "Product Group: Group Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix1",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix1"
    ],
    "type": "number",
    "libelle": "Selling Price 1",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix2",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix2"
    ],
    "type": "number",
    "libelle": "Selling Price 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix3",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix3"
    ],
    "type": "number",
    "libelle": "Selling Price 3",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix4",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix4"
    ],
    "type": "number",
    "libelle": "Selling Price 4",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixVendant_Liste0_Prix5",
    "liste": null,
    "chemin": [
     "PrixVendant_Liste0_Prix5"
    ],
    "type": "number",
    "libelle": "Selling Price 5",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixCoutant_DernierCoutant",
    "liste": null,
    "chemin": [
     "PrixCoutant_DernierCoutant"
    ],
    "type": "number",
    "libelle": "Last Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteMininum",
    "liste": null,
    "chemin": [
     "Inventaire_QteMininum"
    ],
    "type": "number",
    "libelle": "Minimum Quantity",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteMaximum",
    "liste": null,
    "chemin": [
     "Inventaire_QteMaximum"
    ],
    "type": "number",
    "libelle": "Maximum Quantity",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description2",
    "liste": null,
    "chemin": [
     "Description2"
    ],
    "type": "string",
    "libelle": "Description 2",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Commentaire",
    "liste": null,
    "chemin": [
     "Commentaire"
    ],
    "type": "string",
    "libelle": "Comment",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixCoutant_CoutantMoyen",
    "liste": null,
    "chemin": [
     "PrixCoutant_CoutantMoyen"
    ],
    "type": "number",
    "libelle": "Average Cost",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_QteEnMain",
    "liste": null,
    "chemin": [
     "Inventaire_QteEnMain"
    ],
    "type": "number",
    "libelle": "Quantity On Hand",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Inventaire_Localisation",
    "liste": null,
    "chemin": [
     "Inventaire_Localisation"
    ],
    "type": "string",
    "libelle": "Inventory Location",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__NoCompteGL_Vente",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "NoCompteGL_Vente"
    ],
    "type": "string",
    "libelle": "Product Group: Sales GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "GroupeProduit__NoCompteGL_Achat",
    "liste": null,
    "chemin": [
     "GroupeProduit",
     "NoCompteGL_Achat"
    ],
    "type": "string",
    "libelle": "Product Group: Purchase GL Account Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Description",
    "liste": null,
    "chemin": [
     "Description"
    ],
    "type": "string",
    "libelle": "Description",
    "requis": false,
    "requisPour": []
   }
  ],
  "sortie": [
   {
    "cle": "NoProduit",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "Description1",
    "type": "string",
    "libelle": "Description 1"
   },
   {
    "cle": "Description2",
    "type": "string",
    "libelle": "Description 2"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "PrixVendant_Liste0_Prix1",
    "type": "number",
    "libelle": "Selling Price 1"
   },
   {
    "cle": "PrixCoutant_DernierCoutant",
    "type": "number",
    "libelle": "Last Cost"
   },
   {
    "cle": "Inventaire_QteEnMain",
    "type": "number",
    "libelle": "Quantity On Hand"
   },
   {
    "cle": "Inventaire_QteDisponible",
    "type": "number",
    "libelle": "Quantity Available"
   },
   {
    "cle": "CodeUPC1",
    "type": "string",
    "libelle": "UPC Code"
   },
   {
    "cle": "GroupeProduit",
    "type": "string",
    "libelle": "Product Group"
   },
   {
    "cle": "Description3",
    "type": "string",
    "libelle": "Description 3"
   },
   {
    "cle": "Description_Courte1",
    "type": "string",
    "libelle": "Short Description 1"
   },
   {
    "cle": "CodeUnite_Court",
    "type": "string",
    "libelle": "Unit Code (Short)"
   },
   {
    "cle": "CodeUnite_Long",
    "type": "string",
    "libelle": "Unit Code (Long)"
   },
   {
    "cle": "PrixVendant_Liste0_Prix2-5",
    "type": "number",
    "libelle": "Selling Prices 2 to 5"
   },
   {
    "cle": "PrixCoutant_ProchainCoutant",
    "type": "number",
    "libelle": "Next Cost"
   },
   {
    "cle": "Inventaire_Localisation",
    "type": "string",
    "libelle": "Inventory Location"
   },
   {
    "cle": "GroupeProduit.CodeGroupe",
    "type": "string",
    "libelle": "Product Group Code"
   },
   {
    "cle": "No_Fournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "NoProduit_Fournisseur",
    "type": "string",
    "libelle": "Supplier Product Number"
   },
   {
    "cle": "prix_ProchainCoutant",
    "type": "number",
    "libelle": "Next Cost"
   },
   {
    "cle": "CodeUPC_Fournisseur",
    "type": "string",
    "libelle": "Supplier UPC Code"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "Qte_Economique",
    "type": "number",
    "libelle": "Economic Order Quantity"
   },
   {
    "cle": "Description_Courte2",
    "type": "string",
    "libelle": "Short Description 2"
   },
   {
    "cle": "Commentaire",
    "type": "string",
    "libelle": "Comment"
   },
   {
    "cle": "PrixVendant_Liste0_Prix2",
    "type": "number",
    "libelle": "Selling Price 2"
   },
   {
    "cle": "PrixVendant_Liste0_Prix3",
    "type": "number",
    "libelle": "Selling Price 3"
   },
   {
    "cle": "PrixVendant_Liste0_Prix4",
    "type": "number",
    "libelle": "Selling Price 4"
   },
   {
    "cle": "PrixVendant_Liste0_Prix5",
    "type": "number",
    "libelle": "Selling Price 5"
   },
   {
    "cle": "PrixCoutant_CoutantMoyen",
    "type": "number",
    "libelle": "Average Cost"
   },
   {
    "cle": "Inventaire_QteReservee",
    "type": "number",
    "libelle": "Quantity Reserved"
   },
   {
    "cle": "Inventaire_QteEnCommande",
    "type": "number",
    "libelle": "Quantity On Customer Order"
   },
   {
    "cle": "Inventaire_QteEnAchat",
    "type": "number",
    "libelle": "Quantity On Purchase Order"
   },
   {
    "cle": "Inventaire_QteMininum",
    "type": "number",
    "libelle": "Minimum Quantity"
   },
   {
    "cle": "Inventaire_QteMaximum",
    "type": "number",
    "libelle": "Maximum Quantity"
   },
   {
    "cle": "Inventaire_Entrepôt",
    "type": "string",
    "libelle": "Warehouse"
   },
   {
    "cle": "IsAProductItem",
    "type": "boolean",
    "libelle": "Is A Product Item"
   },
   {
    "cle": "ItemProduit_ProduitParent_No",
    "type": "string",
    "libelle": "Parent Product Number"
   },
   {
    "cle": "Caracteristique01_Nom",
    "type": "string",
    "libelle": "Attribute 1 Name"
   },
   {
    "cle": "Caracteristique01_ValeurNom",
    "type": "string",
    "libelle": "Attribute 1 Value"
   },
   {
    "cle": "Caracteristique02_Nom",
    "type": "string",
    "libelle": "Attribute 2 Name"
   },
   {
    "cle": "Caracteristique02_ValeurNom",
    "type": "string",
    "libelle": "Attribute 2 Value"
   },
   {
    "cle": "Caracteristique03_Nom",
    "type": "string",
    "libelle": "Attribute 3 Name"
   },
   {
    "cle": "Caracteristique03_ValeurNom",
    "type": "string",
    "libelle": "Attribute 3 Value"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "ProductGroup",
  "un": "Product Group",
  "des": "Product Groups",
  "cle": "CodeGroupe",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "CodeGroupe",
    "type": "string",
    "libelle": "Group Code"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "DescGroupe",
    "type": "string",
    "libelle": "Group Description"
   }
  ],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "CodeGroupe",
    "type": "string",
    "libelle": "Group Code"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "FicheNomComplet",
    "type": "string",
    "libelle": "Full Name"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "DescGroupe",
    "type": "string",
    "libelle": "Group Description"
   },
   {
    "cle": "NoCompteGL_Vente",
    "type": "string",
    "libelle": "Sales GL Account Number"
   },
   {
    "cle": "NoCompteGL_Achat",
    "type": "string",
    "libelle": "Purchase GL Account Number"
   },
   {
    "cle": "ExceptionDeTaxesActives",
    "type": "boolean",
    "libelle": "Active Tax Exceptions"
   },
   {
    "cle": "ExceptionDeTaxes",
    "type": "string",
    "libelle": "Tax Exceptions"
   },
   {
    "cle": "DefaultTaxCategoryId",
    "type": "string",
    "libelle": "Default Tax Category ID"
   },
   {
    "cle": "DefaultTaxCategoryCode",
    "type": "string",
    "libelle": "Default Tax Category Code"
   },
   {
    "cle": "ParentCategoryId",
    "type": "string",
    "libelle": "Parent Category ID"
   },
   {
    "cle": "ParentCategoryCode",
    "type": "string",
    "libelle": "Parent Category Code"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "ProductTrail",
  "un": "Inventory Movement",
  "des": "Inventory Movements",
  "cle": null,
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": "DateMouvement",
  "recherche": [
   {
    "nom": "DateMouvement",
    "type": "date",
    "libelle": "Movement Date"
   },
   {
    "nom": "NoDocumentAssociee",
    "type": "string",
    "libelle": "Related Document Number"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "NoProduit",
    "liste": null,
    "chemin": [
     "NoProduit"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "NoProduit_NoUniqueSystemeSource",
    "liste": null,
    "chemin": [
     "NoProduit_NoUniqueSystemeSource"
    ],
    "type": "string",
    "libelle": "Product Number Source System ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "DateMouvement",
    "liste": null,
    "chemin": [
     "DateMouvement"
    ],
    "type": "date",
    "libelle": "Movement Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Quantitee",
    "liste": null,
    "chemin": [
     "Quantitee"
    ],
    "type": "number",
    "libelle": "Quantity",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PrixCoutant",
    "liste": null,
    "chemin": [
     "PrixCoutant"
    ],
    "type": "number",
    "libelle": "Cost Price",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoMouvementInventaire",
    "type": "string",
    "libelle": "Inventory Movement Number"
   },
   {
    "cle": "NoMouvementInventaire_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Inventory Movement Source System ID"
   },
   {
    "cle": "TypeMouvementInventaire",
    "type": "string",
    "libelle": "Inventory Movement Type"
   },
   {
    "cle": "NoProduit",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "cle": "NoProduit_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Product Number Source System ID"
   },
   {
    "cle": "DescriptionProduit",
    "type": "string",
    "libelle": "Product Description"
   },
   {
    "cle": "Localisation",
    "type": "string",
    "libelle": "Location"
   },
   {
    "cle": "Localisation_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Location Source System ID"
   },
   {
    "cle": "DateMouvement",
    "type": "date",
    "libelle": "Movement Date"
   },
   {
    "cle": "Commentaire",
    "type": "string",
    "libelle": "Comment"
   },
   {
    "cle": "Quantitee",
    "type": "number",
    "libelle": "Quantity"
   },
   {
    "cle": "PrixCoutant",
    "type": "number",
    "libelle": "Cost Price"
   },
   {
    "cle": "PrixVendant",
    "type": "number",
    "libelle": "Selling Price"
   },
   {
    "cle": "NoDocumentAssociee",
    "type": "string",
    "libelle": "Related Document Number"
   },
   {
    "cle": "NoDocumentAssociee_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Related Document Source System ID"
   },
   {
    "cle": "NoLigneDocumentAssociee",
    "type": "integer",
    "libelle": "Related Document Line Number"
   },
   {
    "cle": "UsagerNo",
    "type": "string",
    "libelle": "User Number"
   },
   {
    "cle": "NoProduitFournisseur",
    "type": "string",
    "libelle": "Supplier Product Number"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "cle": "IsAProductItem",
    "type": "boolean",
    "libelle": "Is A Product Item"
   },
   {
    "cle": "ItemProduit_no",
    "type": "string",
    "libelle": "Product Item Number"
   },
   {
    "cle": "ItemProduit_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Product Item Source System ID"
   },
   {
    "cle": "Segment_No",
    "type": "string",
    "libelle": "Segment Number"
   },
   {
    "cle": "Segment_Nom",
    "type": "string",
    "libelle": "Segment Name"
   },
   {
    "cle": "Caracteristique01_ValeurNo",
    "type": "string",
    "libelle": "Attribute 1 Value Number"
   },
   {
    "cle": "Caracteristique01_Nom",
    "type": "string",
    "libelle": "Attribute 1 Name"
   },
   {
    "cle": "Caracteristique02_ValeurNo",
    "type": "string",
    "libelle": "Attribute 2 Value Number"
   },
   {
    "cle": "Caracteristique02_Nom",
    "type": "string",
    "libelle": "Attribute 2 Name"
   },
   {
    "cle": "Caracteristique03_ValeurNo",
    "type": "string",
    "libelle": "Attribute 3 Value Number"
   },
   {
    "cle": "Caracteristique03_Nom",
    "type": "string",
    "libelle": "Attribute 3 Name"
   }
  ]
 },
 {
  "entite": "Employee",
  "un": "Employee",
  "des": "Employees",
  "cle": "NoEmploye",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoEmploye",
    "type": "string",
    "libelle": "Employee Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "PrenomEmploye",
    "type": "string",
    "libelle": "Employee First Name"
   },
   {
    "nom": "NomEmploye",
    "type": "string",
    "libelle": "Employee Last Name"
   },
   {
    "nom": "Adresse1",
    "type": "string",
    "libelle": "Address 1"
   },
   {
    "nom": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "nom": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "nom": "NoAssuranceSocial",
    "type": "string",
    "libelle": "Social Insurance Number"
   },
   {
    "nom": "Telephone1",
    "type": "string",
    "libelle": "Phone 1"
   }
  ],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoEmploye",
    "type": "string",
    "libelle": "Employee Number"
   },
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoAssuranceSocial",
    "type": "string",
    "libelle": "Social Insurance Number"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "NomEmploye",
    "type": "string",
    "libelle": "Employee Last Name"
   },
   {
    "cle": "PrenomEmploye",
    "type": "string",
    "libelle": "Employee First Name"
   },
   {
    "cle": "NomCompletEmploye",
    "type": "string",
    "libelle": "Employee Full Name"
   },
   {
    "cle": "DateNaissance",
    "type": "date",
    "libelle": "Birth Date"
   },
   {
    "cle": "Adresse1",
    "type": "string",
    "libelle": "Address 1"
   },
   {
    "cle": "Adresse2",
    "type": "string",
    "libelle": "Address 2"
   },
   {
    "cle": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "CodePostal",
    "type": "string",
    "libelle": "Postal Code"
   },
   {
    "cle": "Telephone1",
    "type": "string",
    "libelle": "Phone 1"
   },
   {
    "cle": "Telephone2",
    "type": "string",
    "libelle": "Phone 2"
   },
   {
    "cle": "EmailEmploye",
    "type": "string",
    "libelle": "Employee Email"
   },
   {
    "cle": "Courriel1",
    "type": "string",
    "libelle": "Email 1"
   },
   {
    "cle": "Departement",
    "type": "string",
    "libelle": "Department"
   },
   {
    "cle": "DateEmbauche",
    "type": "date",
    "libelle": "Hire Date"
   },
   {
    "cle": "DateFinEmploi",
    "type": "date",
    "libelle": "Employment End Date"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "Payroll",
  "un": "Payroll Entry",
  "des": "Payroll Entries",
  "cle": null,
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": "date_Emission",
  "recherche": [
   {
    "nom": "date_DebutPeriodPaie",
    "type": "date",
    "libelle": "Pay Period Start Date"
   },
   {
    "nom": "date_FinPeriodPaie",
    "type": "date",
    "libelle": "Pay Period End Date"
   },
   {
    "nom": "date_Emission",
    "type": "date",
    "libelle": "Issue Date"
   },
   {
    "nom": "MontantBrut",
    "type": "number",
    "libelle": "Gross Amount"
   },
   {
    "nom": "MontantNet",
    "type": "number",
    "libelle": "Net Amount"
   }
  ],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "int_NoPeriode",
    "type": "integer",
    "libelle": "Period Number"
   },
   {
    "cle": "date_DebutPeriodPaie",
    "type": "date",
    "libelle": "Pay Period Start Date"
   },
   {
    "cle": "date_FinPeriodPaie",
    "type": "date",
    "libelle": "Pay Period End Date"
   },
   {
    "cle": "date_Emission",
    "type": "date",
    "libelle": "Issue Date"
   },
   {
    "cle": "MontantBrut",
    "type": "number",
    "libelle": "Gross Amount"
   },
   {
    "cle": "MontantNet",
    "type": "number",
    "libelle": "Net Amount"
   }
  ]
 },
 {
  "entite": "Timesheet",
  "un": "Timesheet",
  "des": "Timesheets",
  "cle": null,
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": "IssueDate",
  "recherche": [
   {
    "nom": "EmployeeNumber",
    "type": "string",
    "libelle": "Employee Number"
   },
   {
    "nom": "PeriodStartDate",
    "type": "date",
    "libelle": "Period Start Date"
   },
   {
    "nom": "PeriodEndDate",
    "type": "date",
    "libelle": "Period End Date"
   },
   {
    "nom": "IssueDate",
    "type": "date",
    "libelle": "Issue Date"
   },
   {
    "nom": "PayPeriodNumber",
    "type": "string",
    "libelle": "Pay Period Number"
   },
   {
    "nom": "WeekNumber",
    "type": "string",
    "libelle": "Week Number"
   },
   {
    "nom": "EmployeeStatus",
    "type": "string",
    "libelle": "Employee Status"
   },
   {
    "nom": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "nom": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "nom": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "EmployeeNumber",
    "liste": null,
    "chemin": [
     "EmployeeNumber"
    ],
    "type": "string",
    "libelle": "Employee Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PeriodStartDate",
    "liste": null,
    "chemin": [
     "PeriodStartDate"
    ],
    "type": "date",
    "libelle": "Period Start Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PeriodEndDate",
    "liste": null,
    "chemin": [
     "PeriodEndDate"
    ],
    "type": "date",
    "libelle": "Period End Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "IssueDate",
    "liste": null,
    "chemin": [
     "IssueDate"
    ],
    "type": "date",
    "libelle": "Issue Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "PayPeriodNumber",
    "liste": null,
    "chemin": [
     "PayPeriodNumber"
    ],
    "type": "string",
    "libelle": "Pay Period Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "WeekNumber",
    "liste": null,
    "chemin": [
     "WeekNumber"
    ],
    "type": "string",
    "libelle": "Week Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "EmployeeStatus",
    "liste": null,
    "chemin": [
     "EmployeeStatus"
    ],
    "type": "string",
    "libelle": "Employee Status",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "Province",
    "liste": null,
    "chemin": [
     "Province"
    ],
    "type": "string",
    "libelle": "Province",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ProjectNumber",
    "liste": "TimeSheetLines",
    "chemin": [
     "ProjectNumber"
    ],
    "type": "string",
    "libelle": "Project Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__JobCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "JobCode"
    ],
    "type": "string",
    "libelle": "Job Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ClassCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "ClassCode"
    ],
    "type": "string",
    "libelle": "Class Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__Region",
    "liste": "TimeSheetLines",
    "chemin": [
     "Region"
    ],
    "type": "string",
    "libelle": "Region",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ActivityCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "ActivityCode"
    ],
    "type": "string",
    "libelle": "Activity Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__WorkType",
    "liste": "TimeSheetLines",
    "chemin": [
     "WorkType"
    ],
    "type": "string",
    "libelle": "Work Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__SalaryType",
    "liste": "TimeSheetLines",
    "chemin": [
     "SalaryType"
    ],
    "type": "string",
    "libelle": "Salary Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__HourlyRate",
    "liste": "TimeSheetLines",
    "chemin": [
     "HourlyRate"
    ],
    "type": "number",
    "libelle": "Hourly Rate",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__RegularHours",
    "liste": "TimeSheetLines",
    "chemin": [
     "RegularHours"
    ],
    "type": "number",
    "libelle": "Regular Hours",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__OvertimeHours",
    "liste": "TimeSheetLines",
    "chemin": [
     "OvertimeHours"
    ],
    "type": "number",
    "libelle": "Overtime Hours",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__DoubleOvertimeHours",
    "liste": "TimeSheetLines",
    "chemin": [
     "DoubleOvertimeHours"
    ],
    "type": "number",
    "libelle": "Double Overtime Hours",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ProfileCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "ProfileCode"
    ],
    "type": "string",
    "libelle": "Profile Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__WorkSiteType",
    "liste": "TimeSheetLines",
    "chemin": [
     "WorkSiteType"
    ],
    "type": "string",
    "libelle": "Work Site Type",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__Bonuses",
    "liste": "TimeSheetLines",
    "chemin": [
     "Bonuses"
    ],
    "type": "string",
    "libelle": "Bonuses",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__SalaryAnnex",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "SalaryAnnex"
    ],
    "type": "string",
    "libelle": "Extended Properties: Salary Annex",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__InsurableHours",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "InsurableHours"
    ],
    "type": "number",
    "libelle": "Extended Properties: Insurable Hours",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__CSSTClassificationUnit",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "CSSTClassificationUnit"
    ],
    "type": "string",
    "libelle": "Extended Properties: CSST Classification Unit",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__PayableAccountCSST",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "PayableAccountCSST"
    ],
    "type": "string",
    "libelle": "Extended Properties: Payable Account CSST",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__UnionCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "UnionCode"
    ],
    "type": "string",
    "libelle": "Extended Properties: Union Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "TimeSheetLines__ExtendedProperties__LocalCode",
    "liste": "TimeSheetLines",
    "chemin": [
     "ExtendedProperties",
     "LocalCode"
    ],
    "type": "string",
    "libelle": "Extended Properties: Local Code",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "EmployeeNumber",
    "type": "string",
    "libelle": "Employee Number"
   },
   {
    "cle": "PeriodStartDate",
    "type": "date",
    "libelle": "Period Start Date"
   },
   {
    "cle": "PeriodEndDate",
    "type": "date",
    "libelle": "Period End Date"
   },
   {
    "cle": "IssueDate",
    "type": "date",
    "libelle": "Issue Date"
   },
   {
    "cle": "PayPeriodNumber",
    "type": "string",
    "libelle": "Pay Period Number"
   },
   {
    "cle": "WeekNumber",
    "type": "string",
    "libelle": "Week Number"
   },
   {
    "cle": "EmployeeStatus",
    "type": "string",
    "libelle": "Employee Status"
   },
   {
    "cle": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "cle": "IsBilled",
    "type": "boolean",
    "libelle": "Is Billed"
   },
   {
    "cle": "IsLastPayPeriod",
    "type": "boolean",
    "libelle": "Is Last Pay Period"
   },
   {
    "cle": "Description",
    "type": "string",
    "libelle": "Description"
   },
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   }
  ]
 },
 {
  "entite": "Activity",
  "un": "Activity",
  "des": "Activities",
  "cle": "NoActivite",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoActivite",
    "type": "string",
    "libelle": "Activity Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "DescriptionFR",
    "type": "string",
    "libelle": "Description (French)"
   },
   {
    "nom": "DescriptionEN",
    "type": "string",
    "libelle": "Description (English)"
   },
   {
    "nom": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "nom": "NoFournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   }
  ],
  "expand": [
   {
    "nom": "RepartitionParProjet",
    "libelle": "Project Allocation"
   }
  ],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoActivite",
    "type": "string",
    "libelle": "Activity Number"
   },
   {
    "cle": "DescriptionFR",
    "type": "string",
    "libelle": "Description (French)"
   },
   {
    "cle": "DescriptionEN",
    "type": "string",
    "libelle": "Description (English)"
   },
   {
    "cle": "NoFournisseur",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "NoCompteGL",
    "type": "string",
    "libelle": "GL Account Number"
   },
   {
    "cle": "DateTransaction",
    "type": "date",
    "libelle": "Transaction Date"
   },
   {
    "cle": "MontantReparti",
    "type": "number",
    "libelle": "Allocated Amount"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   }
  ]
 },
 {
  "entite": "Equipment",
  "un": "Equipment",
  "des": "Equipment",
  "cle": "SerialNumber",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": null,
  "dateDoc": null,
  "recherche": [],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "SerialNumber",
    "type": "string",
    "libelle": "Serial Number"
   },
   {
    "cle": "PieceNumber",
    "type": "string",
    "libelle": "Piece Number"
   },
   {
    "cle": "EquipmentDescription",
    "type": "string",
    "libelle": "Equipment Description"
   },
   {
    "cle": "CustomerNumber",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "cle": "EquipmentSite",
    "type": "string",
    "libelle": "Equipment Site"
   }
  ]
 },
 {
  "entite": "Project",
  "un": "Project",
  "des": "Projects",
  "cle": "NoProjet",
  "lire": true,
  "creer": false,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "Fiche_DerniereModification",
  "dateDoc": null,
  "recherche": [
   {
    "nom": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "nom": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "nom": "NomProjet",
    "type": "string",
    "libelle": "Project Name"
   },
   {
    "nom": "TypeProjet1",
    "type": "string",
    "libelle": "Project Type"
   },
   {
    "nom": "Client_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Customer Source System ID"
   },
   {
    "nom": "Client_No",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "nom": "EmployeResponsable_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Responsible Employee Source System ID"
   },
   {
    "nom": "DateDebutProjet",
    "type": "date",
    "libelle": "Project Start Date"
   },
   {
    "nom": "DateFinProjet",
    "type": "date",
    "libelle": "Project End Date"
   },
   {
    "nom": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   },
   {
    "nom": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "nom": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "nom": "Adresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "nom": "EmployeResponsable_No",
    "type": "string",
    "libelle": "Responsible Employee Number"
   }
  ],
  "expand": [],
  "champsCreer": [],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Source System ID"
   },
   {
    "cle": "NoProjet",
    "type": "string",
    "libelle": "Project Number"
   },
   {
    "cle": "NomProjet",
    "type": "string",
    "libelle": "Project Name"
   },
   {
    "cle": "EstActif",
    "type": "boolean",
    "libelle": "Is Active"
   },
   {
    "cle": "TypeProjet1",
    "type": "string",
    "libelle": "Project Type"
   },
   {
    "cle": "Client_No",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "cle": "Client_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Customer Source System ID"
   },
   {
    "cle": "ClientFacturerA_No",
    "type": "string",
    "libelle": "Bill To Customer Number"
   },
   {
    "cle": "ClientFacturerA_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Bill To Customer Source System ID"
   },
   {
    "cle": "EmployeResponsable_No",
    "type": "string",
    "libelle": "Responsible Employee Number"
   },
   {
    "cle": "EmployeResponsable_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Responsible Employee Source System ID"
   },
   {
    "cle": "ProjetInitial_No",
    "type": "string",
    "libelle": "Initial Project Number"
   },
   {
    "cle": "ProjetInitial_NoUniqueSystemeSource",
    "type": "string",
    "libelle": "Initial Project Source System ID"
   },
   {
    "cle": "Adresse",
    "type": "string",
    "libelle": "Address"
   },
   {
    "cle": "Ville",
    "type": "string",
    "libelle": "City"
   },
   {
    "cle": "Province",
    "type": "string",
    "libelle": "Province"
   },
   {
    "cle": "DateDebutProjet",
    "type": "date",
    "libelle": "Project Start Date"
   },
   {
    "cle": "DateFinProjet",
    "type": "date",
    "libelle": "Project End Date"
   },
   {
    "cle": "CompteClientMontantVenteADate",
    "type": "number",
    "libelle": "Customer Account Sales To Date"
   },
   {
    "cle": "CompteClientMontantAchatADate",
    "type": "number",
    "libelle": "Customer Account Purchases To Date"
   },
   {
    "cle": "CompteClientRetenueTotaleADate",
    "type": "number",
    "libelle": "Customer Account Total Holdback To Date"
   },
   {
    "cle": "CompteClientRetetueARecevoirADate",
    "type": "number",
    "libelle": "Customer Account Holdback Receivable To Date"
   },
   {
    "cle": "CompteFournisseurMontantAchatADate",
    "type": "number",
    "libelle": "Supplier Account Purchases To Date"
   },
   {
    "cle": "CompteFournisseurSoldeAPayerADate",
    "type": "number",
    "libelle": "Supplier Account Balance Payable To Date"
   },
   {
    "cle": "CompteFournisseurRetenueTotaleADate",
    "type": "number",
    "libelle": "Supplier Account Total Holdback To Date"
   },
   {
    "cle": "CompteFournisseurRetetueAPayerADate",
    "type": "number",
    "libelle": "Supplier Account Holdback Payable To Date"
   },
   {
    "cle": "Fiche_DerniereModification",
    "type": "date",
    "libelle": "Last Modified"
   }
  ]
 },
 {
  "entite": "WorkOrder",
  "un": "Work Order",
  "des": "Work Orders",
  "cle": "WorkOrderNumber",
  "lire": true,
  "creer": true,
  "modifier": false,
  "enveloppe": null,
  "upsertAcomba": false,
  "cleDansCorps": false,
  "dateModif": "LastModifiedDate",
  "dateDoc": "CreationDate",
  "recherche": [
   {
    "nom": "WorkOrderNumber",
    "type": "string",
    "libelle": "Work Order Number"
   },
   {
    "nom": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   },
   {
    "nom": "Id",
    "type": "string",
    "libelle": "ID"
   },
   {
    "nom": "CreationDate",
    "type": "date",
    "libelle": "Creation Date"
   },
   {
    "nom": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "nom": "ExpectedDate",
    "type": "date",
    "libelle": "Expected Date"
   },
   {
    "nom": "ServiceRequestType",
    "type": "string",
    "libelle": "Service Request Type"
   },
   {
    "nom": "PriorityCode",
    "type": "string",
    "libelle": "Priority Code"
   },
   {
    "nom": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "nom": "CustomerNumber",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "nom": "CustomerName",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "nom": "CustomerContact",
    "type": "string",
    "libelle": "Customer Contact"
   },
   {
    "nom": "TechnicianId",
    "type": "string",
    "libelle": "Technician ID"
   },
   {
    "nom": "TechnicianName",
    "type": "string",
    "libelle": "Technician Name"
   },
   {
    "nom": "LabourCode",
    "type": "string",
    "libelle": "Labour Code"
   }
  ],
  "expand": [],
  "champsCreer": [
   {
    "cle": "CustomerId",
    "liste": null,
    "chemin": [
     "CustomerId"
    ],
    "type": "string",
    "libelle": "Customer ID",
    "requis": true,
    "requisPour": [
     "Servex"
    ]
   },
   {
    "cle": "TechnicianNumber",
    "liste": null,
    "chemin": [
     "TechnicianNumber"
    ],
    "type": "string",
    "libelle": "Technician Number",
    "requis": true,
    "requisPour": [
     "Servex"
    ]
   },
   {
    "cle": "DispatcherNumber",
    "liste": null,
    "chemin": [
     "DispatcherNumber"
    ],
    "type": "string",
    "libelle": "Dispatcher Number",
    "requis": true,
    "requisPour": [
     "Servex"
    ]
   },
   {
    "cle": "PaymentMethod",
    "liste": null,
    "chemin": [
     "PaymentMethod"
    ],
    "type": "string",
    "libelle": "Payment Method",
    "requis": true,
    "requisPour": [
     "Servex"
    ]
   },
   {
    "cle": "CreationDate",
    "liste": null,
    "chemin": [
     "CreationDate"
    ],
    "type": "date",
    "libelle": "Creation Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "LastModifiedDate",
    "liste": null,
    "chemin": [
     "LastModifiedDate"
    ],
    "type": "date",
    "libelle": "Last Modified Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ExpectedDate",
    "liste": null,
    "chemin": [
     "ExpectedDate"
    ],
    "type": "date",
    "libelle": "Expected Date",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerNumber",
    "liste": null,
    "chemin": [
     "CustomerNumber"
    ],
    "type": "string",
    "libelle": "Customer Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerName",
    "liste": null,
    "chemin": [
     "CustomerName"
    ],
    "type": "string",
    "libelle": "Customer Name",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerAddressLine",
    "liste": null,
    "chemin": [
     "CustomerAddressLine"
    ],
    "type": "string",
    "libelle": "Customer Address Line",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerCity",
    "liste": null,
    "chemin": [
     "CustomerCity"
    ],
    "type": "string",
    "libelle": "Customer City",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerCountry",
    "liste": null,
    "chemin": [
     "CustomerCountry"
    ],
    "type": "string",
    "libelle": "Customer Country",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerPostalCode",
    "liste": null,
    "chemin": [
     "CustomerPostalCode"
    ],
    "type": "string",
    "libelle": "Customer Postal Code",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerPhone",
    "liste": null,
    "chemin": [
     "CustomerPhone"
    ],
    "type": "string",
    "libelle": "Customer Phone",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerEmail",
    "liste": null,
    "chemin": [
     "CustomerEmail"
    ],
    "type": "string",
    "libelle": "Customer Email",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "CustomerContact",
    "liste": null,
    "chemin": [
     "CustomerContact"
    ],
    "type": "string",
    "libelle": "Customer Contact",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SalesRepId",
    "liste": null,
    "chemin": [
     "SalesRepId"
    ],
    "type": "string",
    "libelle": "Sales Rep ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "SalesRepNumber",
    "liste": null,
    "chemin": [
     "SalesRepNumber"
    ],
    "type": "string",
    "libelle": "Sales Rep Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__ProductId",
    "liste": "ProductLines",
    "chemin": [
     "ProductId"
    ],
    "type": "string",
    "libelle": "Product ID",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__ProductNumber",
    "liste": "ProductLines",
    "chemin": [
     "ProductNumber"
    ],
    "type": "string",
    "libelle": "Product Number",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__LineDescription",
    "liste": "ProductLines",
    "chemin": [
     "LineDescription"
    ],
    "type": "string",
    "libelle": "Line Description",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__QuantityInvoiced",
    "liste": "ProductLines",
    "chemin": [
     "QuantityInvoiced"
    ],
    "type": "number",
    "libelle": "Quantity Invoiced",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__QuantityOrdered",
    "liste": "ProductLines",
    "chemin": [
     "QuantityOrdered"
    ],
    "type": "number",
    "libelle": "Quantity Ordered",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__UnitPrice",
    "liste": "ProductLines",
    "chemin": [
     "UnitPrice"
    ],
    "type": "number",
    "libelle": "Unit Price",
    "requis": false,
    "requisPour": []
   },
   {
    "cle": "ProductLines__SellingPrice",
    "liste": "ProductLines",
    "chemin": [
     "SellingPrice"
    ],
    "type": "number",
    "libelle": "Selling Price",
    "requis": false,
    "requisPour": []
   }
  ],
  "champsModifier": [],
  "sortie": [
   {
    "cle": "ErpInternalId",
    "type": "string",
    "libelle": "ERP Internal ID"
   },
   {
    "cle": "Id",
    "type": "string",
    "libelle": "ID"
   },
   {
    "cle": "WorkOrderNumber",
    "type": "string",
    "libelle": "Work Order Number"
   },
   {
    "cle": "CreationDate",
    "type": "date",
    "libelle": "Creation Date"
   },
   {
    "cle": "LastModifiedDate",
    "type": "date",
    "libelle": "Last Modified Date"
   },
   {
    "cle": "ExpectedDate",
    "type": "date",
    "libelle": "Expected Date"
   },
   {
    "cle": "ServiceRequestType",
    "type": "string",
    "libelle": "Service Request Type"
   },
   {
    "cle": "ServiceType",
    "type": "string",
    "libelle": "Service Type"
   },
   {
    "cle": "PriorityCode",
    "type": "string",
    "libelle": "Priority Code"
   },
   {
    "cle": "CustomerId",
    "type": "string",
    "libelle": "Customer ID"
   },
   {
    "cle": "CustomerNumber",
    "type": "string",
    "libelle": "Customer Number"
   },
   {
    "cle": "CustomerName",
    "type": "string",
    "libelle": "Customer Name"
   },
   {
    "cle": "CustomerAddressLine",
    "type": "string",
    "libelle": "Customer Address Line"
   },
   {
    "cle": "CustomerCity",
    "type": "string",
    "libelle": "Customer City"
   },
   {
    "cle": "CustomerCountry",
    "type": "string",
    "libelle": "Customer Country"
   },
   {
    "cle": "CustomerPostalCode",
    "type": "string",
    "libelle": "Customer Postal Code"
   },
   {
    "cle": "CustomerPhone",
    "type": "string",
    "libelle": "Customer Phone"
   },
   {
    "cle": "CustomerEmail",
    "type": "string",
    "libelle": "Customer Email"
   },
   {
    "cle": "CustomerContact",
    "type": "string",
    "libelle": "Customer Contact"
   },
   {
    "cle": "SalesRepId",
    "type": "string",
    "libelle": "Sales Rep ID"
   },
   {
    "cle": "SalesRepNumber",
    "type": "string",
    "libelle": "Sales Rep Number"
   },
   {
    "cle": "TechnicianId",
    "type": "string",
    "libelle": "Technician ID"
   },
   {
    "cle": "TechnicianNumber",
    "type": "string",
    "libelle": "Technician Number"
   },
   {
    "cle": "TechnicianName",
    "type": "string",
    "libelle": "Technician Name"
   },
   {
    "cle": "DispatcherId",
    "type": "string",
    "libelle": "Dispatcher ID"
   },
   {
    "cle": "DispatcherNumber",
    "type": "string",
    "libelle": "Dispatcher Number"
   },
   {
    "cle": "DispatcherName",
    "type": "string",
    "libelle": "Dispatcher Name"
   },
   {
    "cle": "LabourCode",
    "type": "string",
    "libelle": "Labour Code"
   },
   {
    "cle": "TravelCode",
    "type": "string",
    "libelle": "Travel Code"
   },
   {
    "cle": "PaymentMethod",
    "type": "string",
    "libelle": "Payment Method"
   },
   {
    "cle": "WorkOrderHeaderNumber",
    "type": "string",
    "libelle": "Work Order Header Number"
   },
   {
    "cle": "LineNumber",
    "type": "integer",
    "libelle": "Line Number"
   },
   {
    "cle": "LineDescription",
    "type": "string",
    "libelle": "Line Description"
   },
   {
    "cle": "ProductId",
    "type": "string",
    "libelle": "Product ID"
   },
   {
    "cle": "ProductNumber",
    "type": "string",
    "libelle": "Product Number"
   },
   {
    "cle": "ProductCategoryId",
    "type": "string",
    "libelle": "Product Category ID"
   },
   {
    "cle": "ProductCategoryNumber",
    "type": "string",
    "libelle": "Product Category Number"
   },
   {
    "cle": "SupplierId",
    "type": "string",
    "libelle": "Supplier ID"
   },
   {
    "cle": "SupplierNumber",
    "type": "string",
    "libelle": "Supplier Number"
   },
   {
    "cle": "QuantityOrdered",
    "type": "number",
    "libelle": "Quantity Ordered"
   },
   {
    "cle": "QuantityShipped",
    "type": "number",
    "libelle": "Quantity Shipped"
   },
   {
    "cle": "QuantityInvoiced",
    "type": "number",
    "libelle": "Quantity Invoiced"
   },
   {
    "cle": "UnitPrice",
    "type": "number",
    "libelle": "Unit Price"
   },
   {
    "cle": "UnitCost",
    "type": "number",
    "libelle": "Unit Cost"
   },
   {
    "cle": "SellingPrice",
    "type": "number",
    "libelle": "Selling Price"
   },
   {
    "cle": "DiscountPercentage",
    "type": "number",
    "libelle": "Discount Percentage"
   },
   {
    "cle": "TaxAmount",
    "type": "number",
    "libelle": "Tax Amount"
   },
   {
    "cle": "Tax2Amount",
    "type": "number",
    "libelle": "Tax2 Amount"
   },
   {
    "cle": "TotalAmount",
    "type": "number",
    "libelle": "Total Amount"
   },
   {
    "cle": "WorkOrderId",
    "type": "string",
    "libelle": "Work Order ID"
   }
  ]
 }
];
