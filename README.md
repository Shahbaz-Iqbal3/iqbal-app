# Iqbal App

The source code of [drallamaiqbal.com](https://drallamaiqbal.com), a website dedicated to the poetry of Allama Iqbal. Built with Next.js, Supabase and NextAuth.

## Run it locally

1. Fork and clone the repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in values from your **own** Supabase project and Google OAuth app.
4. Run `npm run dev` and open http://localhost:3000.

In Google Cloud, add `http://localhost:3000/api/auth/callback/google` as a redirect URI.

The full database schema and sample data are not included yet, so pages that read from the database will not work locally.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is under the MIT License. The license does not cover poetry text, translations, audio or images, which may belong to others.
