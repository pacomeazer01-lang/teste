# MANIFESTE IA003 / IA004 — TRANSFERT PARTIEL — NO-GO
Date : 2026-11-27 (Québec). Branche : staging/ia003-interventions-20261126.
Aucun déploiement Cloudflare, aucune requête D1, aucune action métier. Les fichiers ne constituent PAS une release autorisée. La migration SQL est historique : déjà appliquée selon Muse (#3237), ne pas exécuter.
## Inventaire
| Fichier / Worker | Base active confirmée | Candidat | SHA-256 du fichier livré | Octets | Bindings | Tests |
|---|---|---|---|---:|---:|---|
| cob-admin-ia003.js | V800 | Non construit | — | — | 31 sur V800 | 0/39 rejoués |
| cob-commandes-ia003.js + modules | V681 | Non construit | — | — | 6 sur V681 | garde UI002 non vérifiée |
| cob-agent-admin-ia003.js | V32 | V35 (SHA de référence concordant) | 0e36d6ca31f4c80606fc7fc44c332e36a9f8aaa8b944b8123d7efb8baf55368b | 168124 | 5 | relecture exacte GitHub, pas de recette intégrée |
| cob-agent-physique-engine-ia003.js | V400 | export dernier candidat V403, association non prouvée par SHA historique indépendant | e5ce62a93d675c8ddf0af946ba2fdb31b6ee1c4b351f65de0c82e38570d22c87 | 980582 | 9 (métadonnées V403) | relecture exacte GitHub, pas de recette intégrée |
| cob-sales-agent-ia003.js | V370 | V371 (SHA de référence concordant) | 26d856ff8bfae37a0846959850b023872803140dfe72cc2fa69d71a371b25019 | 895104 | 22 | relecture exacte GitHub, pas de recette intégrée |
| knowledge-gaps-v2.sql | déjà appliqué selon Muse | historique uniquement | b0c4661799b7d54d066cb6d29825f077e01acffb4acb4a73c0fc6a3b58647998 | 700 | — | blob Git identique à la source |
## Traçabilité
- AgentAdmin V35 UUID 997f84b6-4840-4af5-ad15-4040ab6ab813 ; source patch commit 6623a3e3a11f47361c58e52889af6a033d1ad3d7 ; V34 3892da34f4c4a52ccf59371f7729d257c43e4e56 ; transfert ac994a44b1965b9e0c885fa1aa35b4951eed438d.
- Engine V403 UUID df2875dc-e0ba-4b25-ab24-7f6f5d314168 ; annotation D1 3071 ; aucun workers/commit_sha dans ses métadonnées ; transfert 438c3e0503c04092dc52f6d3ef2e1d4f5c022389. SHA calculé sur l'export générique, non épinglé à l'UUID. Ne pas assimiler au V402 (commit 10d8f6dd7c01e51402a02d5cc27dcdbb9f454632).
- Sales V371 UUID 9a6dc56d-40a2-47c4-b144-72b0d0b2308e ; source patch commit 10d8f6dd7c01e51402a02d5cc27dcdbb9f454632 ; transfert 0b84c038f32526ab9637c4e463fa5294e1e1937e.
- SQL blob c9baac151d5bf9f1019939a424a777b87460d976 ; transfert f8311893a601974ddcf2754e357ef0121d7bc740.
- Les trois exports sont monofichiers ; contrôle lexical des imports relatifs : 0 chacun. Contrôle limité de six motifs de secrets : 0 correspondance chacun ; pas d'audit exhaustif. Aucun secret de binding exporté. Attention : dépôt cible public.
## Bindings (noms et types, métadonnées Cloudflare, sans valeurs)
- Admin V800 (31) : services ACCUEIL, AGENTADMIN, AI_ROUTER, ASSISTANT, COMMANDES, COMMUN, FINANCE, KEYS, META, META_CHECK, OFFLINE_SYNC, PARAMETRES, PLATFORM, PRODUITS, RELADMIN, SITE, VOIX, ZERNIO_CHECK ; secret_text COB_ACCUEIL_HMAC, COB_AGENTADMIN_HMAC, COB_INTERNAL_HMAC, COB_PARAMS_HMAC, COB_PRODUITS_HMAC, COB_RELADMIN_HMAC, COB_SITE_HMAC, COB_WHO_HMAC, GOOGLE_MAPS_KEY, INVITE_SECRET ; d1 DB ; send_email EMAIL ; kv_namespace MEDIA_KV.
- Commandes V681 (6) : service CAPI, OFFLINE_SYNC ; secret_text COB_INTERNAL_HMAC ; d1 DB ; kv_namespace MEDIA_KV ; queue REPLY_QUEUE.
- AgentAdmin V35 (5) : plain_text A_PROPOS_DES_CLES ; secret_text COB_AGENTADMIN_HMAC, COB_PRODUITS_HMAC ; d1 DB ; service PRODUITS.
- Engine V403 (9) : ai AI ; service AI_ROUTER, PLATFORM, VAULT ; d1 DB ; send_email EMAIL ; media MEDIA ; kv_namespace MEDIA_KV ; queue MEMORY_QUEUE.
- Sales V371 (22) : ai AI ; service AI_ROUTER, ENGINE_DIGITAL, ENGINE_PHYSICAL, ENGINE_SERVICE, META_CONVERSION, PLATFORM, RELANCES, TYPE_DIGITAL, TYPE_PHYSICAL, TYPE_SERVICE ; secret_text ANTHROPIC_API_KEY, DEEPSEEK_API_KEY, ELEVENLABS_API_KEY, INWORLD_API_KEY, LLM_API_KEY, ZERNIO_API_KEY ; d1 DB ; send_email EMAIL ; media MEDIA ; kv_namespace MEDIA_KV ; queue REPLY_QUEUE.
## Blocages
1. Admin actif et dernier V800 UUID 0dff4ffe-159b-4f00-b496-683267bb9624, 100 % trafic. SHA attendu fourni par Muse 57663dd4d6fe6a5f41ff904d83868c41533b03b6caa69f2252f0e4604fd82a1c ; export générique Cloudflare calculé ccb972103a99c99d5055ce5b4369ebf6124776c426dc04126dca4a78e3f9df93 (1253204 octets). Les trois endpoints génériques donnent ce dernier SHA. Pas de rebase publié ; conservation V799 dans un nouveau bundle non certifiée.
2. Commandes V681 UUID f9f2d64c-95d3-4f83-9417-f8d6f853e845 actif 100 %, mais V684 est le dernier candidat concurrent Discussions. Export générique SHA 17cf6baad587cf3a085bc1bbbfc9a14c2721d1680fab1817b2a894fecadba855, 1717325 octets ; pas d'association certaine à V681. Aucun changement Commandes / Discussions effectué.
3. Sources historiques retrouvées dans pacomeazer01-lang/code-entreprise, branche staging/ia003-interventions-20261126 : lot1-patch-v2.json, lot2-patch-v2.json, lot3-patch-v2.json, admin-rebase-v791.json (40 edits, V791 seulement), r3-agentadmin-permission-patch.json, REPRISE-R2.md, RECETTE-PARTIELLE.md et QUALITY-GATE-R2-NO-GO.json. Pas de fichier rebase V797 20 blocs ni recette 39 tests. Dernier commit branche 6623a3e3a11f47361c58e52889af6a033d1ad3d7. Le commit b33bb661 renvoie HTTP 422 No commit found for SHA dans code-entreprise, COB-CRM, emergentcob et cob-entreprise ; teste était vide (HTTP 409 avant transfert). Archive COB-IA003-recette-interventions.zip non retrouvée dans la bibliothèque. git ls-remote local impossible : Could not resolve host: github.com.
4. 39 tests : 0 exécuté, 0 réussi, 0 échoué, 39 non exécutés. Le résultat historique 39/39 indiqué dans la mission n'est pas une nouvelle preuve. Aucun test de compatibilité du lot complet ni recompilation effectuée. Quality Gate historique NO-GO 9/16 non levé.
5. Pour Muse : récupérer les trois exports seulement comme candidats, récupérer les sources exactes V800/V681, le diff V797/V796 et la recette b33bb661 avant rebase, vérifier UI002, comparer les bindings complets et refaire la recette locale. Ne pas réappliquer SQL ; ne pas déployer ce lot incomplet.
## Sources
https://github.com/pacomeazer01-lang/code-entreprise/tree/staging/ia003-interventions-20261126/staging/ia003-interventions-20261126
https://github.com/pacomeazer01-lang/teste/tree/staging/ia003-interventions-20261126
