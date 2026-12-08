import type { ApolloDriverConfig } from "@nestjs/apollo";
import { ConfigService } from "@nestjs/config";
import { isDev } from "../../shared/utils/is-dev.util.js";
import { join } from "path";

export function getGraphQlConfig(
  configService: ConfigService
): ApolloDriverConfig {
  return {
    playground: isDev(configService), // В режиме Dev
    // по такому пути будем открывать в браузере типа постман от grapgql http://localhost:4000/graphql
    path: configService.getOrThrow<string>('GRAPHQL_PREFIX'), 
    autoSchemaFile: join(process.cwd(), 'src/core/graphql/schema.ggl'),
    sortSchema: true,
    context: ({ req, res }: {req: Request, res: Response}) => ({req, res})
  }
}