export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-24 sm:px-10">
        <div className="rounded-[2rem] border border-slate-700 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/40 backdrop-blur-sm">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-200">
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
                Next.js starter deployed from GitHub
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                A production-ready React app for Vercel deployment
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                This app uses Next.js, TypeScript, Tailwind CSS, and the App Router. It is configured for Vercel deployment via GitHub and includes a custom homepage and Vercel config file.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                className="rounded-2xl border border-slate-700 bg-slate-950/80 px-6 py-5 transition hover:border-indigo-400/40 hover:bg-slate-900"
                href="https://github.com/ketankshukla/next-js-react"
                target="_blank"
                rel="noreferrer"
              >
                <h2 className="text-xl font-semibold text-white">View repository</h2>
                <p className="mt-2 text-sm text-slate-400">Inspect the code and verify the GitHub source for your Vercel deployment.</p>
              </a>

              <a
                className="rounded-2xl border border-slate-700 bg-slate-950/80 px-6 py-5 transition hover:border-emerald-400/40 hover:bg-slate-900"
                href="https://vercel.com/new"
                target="_blank"
                rel="noreferrer"
              >
                <h2 className="text-xl font-semibold text-white">Deploy to Vercel</h2>
                <p className="mt-2 text-sm text-slate-400">Link this repository to Vercel and deploy the app instantly.</p>
              </a>
            </div>

            <div className="grid gap-4 rounded-[1.5rem] border border-slate-800 bg-slate-950/75 p-6 text-slate-300 sm:grid-cols-3">
              <div>
                <h3 className="font-semibold text-white">Home page</h3>
                <p className="mt-2 text-sm">Simple deploy-ready landing page.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">Framework</h3>
                <p className="mt-2 text-sm">Next.js 16 + React 19 + Tailwind CSS.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white">Build</h3>
                <p className="mt-2 text-sm">Configured with `npm run build` in `vercel.json`.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
