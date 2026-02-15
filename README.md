# User Management Backend

NestJS + Prisma + PostgreSQL で構築したユーザー管理バックエンドです。  
`domain / application / infrastructure / presentation` の分離を行い、変更容易性を高めた構成にしています。

## Tech Stack

- TypeScript
- NestJS
- PostgreSQL
- Prisma ORM

## Architecture

`src/modules/users` を中心に以下の責務に分離しています。

- `domain`: エンティティ・リポジトリ契約
- `application`: ユースケース（業務ロジック）
- `infrastructure`: Prisma による永続化実装
- `presentation`: HTTP API（Controller / Request / Response DTO）

## Endpoints

- `POST /api/users` ユーザー作成
- `GET /api/users` ユーザー一覧
- `GET /api/users/:id` ユーザー詳細
- `PATCH /api/users/:id` ユーザー更新
- `DELETE /api/users/:id` ユーザー削除

## OpenAPI (Swagger)

- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/api-docs-json`

## このプロジェクトで使っているデコレータ解説

このプロジェクトで使用している `@...` は、NestJS がクラスやメソッドを自動配線するためのメタデータです。

### 1) NestJS の基本デコレータ

- `@Module`: モジュール定義。`imports / controllers / providers` をまとめる。
- `@Global`: そのモジュールをグローバルモジュールとして扱う（他モジュールで明示 import なしでも利用可能）。
- `@Injectable`: DIコンテナに登録可能なクラス（Service / UseCase / Repository実装）であることを示す。
- `@Inject(TOKEN)`: `interface` など型情報だけでは解決できない依存を、トークン指定で注入する。
- `@Controller('path')`: ControllerクラスをHTTPエンドポイントに紐付ける。
- `@Get`, `@Post`, `@Patch`, `@Delete`: HTTPメソッドとルートをメソッドに割り当てる。
- `@Body()`: リクエストボディを引数に注入する。
- `@Param('name')`: パスパラメータを引数に注入する。
- `@HttpCode(status)`: レスポンスのHTTPステータスコードを明示する。

### 2) OpenAPI (Swagger) 用デコレータ

- `@ApiTags('tag')`: Swagger UI上のタグ分類を設定する。
- `@ApiOperation({ summary })`: エンドポイントの概要を設定する。
- `@ApiParam(...)`: パスパラメータの仕様を記述する。
- `@ApiOkResponse(...)`: 成功時レスポンス（200）の仕様を記述する。
- `@ApiNoContentResponse(...)`: 成功時レスポンス（204）の仕様を記述する。
- `@ApiNotFoundResponse(...)`: 404エラー仕様を記述する。
- `@ApiConflictResponse(...)`: 409エラー仕様を記述する。
- `@ApiProperty(...)`: DTOプロパティを必須項目としてSwaggerスキーマに出力する。
- `@ApiPropertyOptional(...)`: DTOプロパティを任意項目としてSwaggerスキーマに出力する。

### 3) バリデーション（class-validator）用デコレータ

- `@IsEmail()`: メールアドレス形式か検証する。
- `@IsString()`: 文字列型か検証する。
- `@IsEnum(EnumType)`: 列挙値に含まれるか検証する。
- `@MinLength(n)`: 最小文字数を検証する。
- `@MaxLength(n)`: 最大文字数を検証する。
- `@IsOptional()`: 値がない場合は他の検証をスキップする（更新API向け）。
- `@IsBoolean()`: 真偽値型か検証する。

### 補足

- これらのバリデーションデコレータは `main.ts` の `ValidationPipe` によって有効化されます。
- DTOに書いたルールは「実行時バリデーション」と「OpenAPI仕様」の両方に反映されます（`class-validator` + `@nestjs/swagger`）。

## Setup

1. 環境変数の準備

```bash
cp .env.example .env
```

2. DB 起動

```bash
docker compose up -d
```

3. Prisma クライアント生成とマイグレーション

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

4. アプリ起動

```bash
npm run dev
```

## Development Scripts

- `npm run dev`: 開発サーバー起動
- `npm run build`: TypeScript ビルド
- `npm run start`: 本番ビルド実行
- `npm run prisma:studio`: Prisma Studio 起動

## Coding Guidelines

- 初心者向けコメント規約: `docs/comment-guidelines.md`
