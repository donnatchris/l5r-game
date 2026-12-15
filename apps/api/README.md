<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Catalogue Three Dynasties

`three-dynasties.sqlite` contient les 502 cartes de l’édition [Three Dynasties](https://oracleofthevoid.com/browse/l5r/set/three-dynasties). `cards.data` conserve les fiches complètes d’Oracle, avec les autres impressions éventuelles, les rulings et le champ `play` quand la fiche le fournit. `printings.data` contient le JSON de l’impression Three Dynasties, indexée par `collector_number` et reliée à sa fiche par `cardid`.

Oracle fournit notamment `cardid` comme entier, `printingid` comme chaîne, et `title`, `type`, `deck` et les statistiques imprimées comme tableaux. Les valeurs telles que `"3"` et `"*"` gardent leur type JSON d’origine. Les champs `image` et `imagehash` conservent les références Oracle aux visuels.

```sql
SELECT p.collector_number,
       coalesce(p.data ->> '$.title[0]', c.data ->> '$.title[0]') AS title,
       c.data ->> '$.type[0]' AS type,
       p.data ->> '$.artimage' AS artimage
FROM printings AS p
JOIN cards AS c USING (cardid)
ORDER BY p.collector_number;
```

Depuis la racine du dépôt, régénérer le fichier avec Python et SQLite 3.38 ou plus récent.

```sh
python3 apps/api/scripts/import_three_dynasties.py
```

### Catalogue avec champs séparés

[three-dynasties-normalized.sqlite](three-dynasties-normalized.sqlite) contient les mêmes 502 cartes et 502 impressions. `cards` expose les données des fiches Oracle et `printings` celles des impressions Three Dynasties. Les deux tables se rejoignent sur `cardid`. Les valeurs numériques usuelles sont stockées comme entiers. Les notations imprimées telles que `+1`, `-`, `*` et `2*` restent du texte. Un champ absent apparaît comme `NULL` dans les colonnes.

```sql
SELECT p.collector_number, p.title, c.type, c.deck, p.force, p.chi,
       p.gold_cost AS printed_gold_cost, c.gold_cost AS oracle_gold_cost,
       p.honor_requirement, p.personal_honor, p.focus_value,
       p.gold_production, p.province_strength, p.starting_honor
FROM printings AS p
JOIN cards AS c USING (cardid)
ORDER BY p.collector_number;
```

`card_fields` et `printing_fields` stockent chaque champ et chaque élément imbriqué, y compris les mots-clés, les effets de `play`, les autres impressions et l’historique. `parent_id` désigne le `node_id` du parent dans la même carte ou impression. `key` est le nom du champ dans un objet ou son indice dans une liste. `kind` conserve le type JSON d’origine, y compris pour les listes et objets vides. `value` contient la valeur scalaire d’origine.

Pour régénérer cette base depuis le catalogue local, sans accès réseau, utiliser Python et SQLite 3.38 ou plus récent.

```sh
python3 apps/api/scripts/normalize_three_dynasties.py
```

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observer](https://observer.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
