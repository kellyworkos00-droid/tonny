
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-8 bg-white dark:bg-zinc-900 shadow flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-kellyos-primary">Tonny Poultry Farm Dashboard</h1>
        <span className="text-sm text-kellyos-secondary font-semibold">KellyOS</span>
      </header>

      {/* Navigation */}
      <nav className="w-full bg-kellyos-primary/10 py-4 px-8 flex gap-6 text-kellyos-primary font-medium text-lg">
        <a href="#dashboard" className="hover:underline">Dashboard</a>
        <a href="#egg" className="hover:underline">Egg Production</a>
        <a href="#birds" className="hover:underline">Bird Management</a>
        <a href="#feed" className="hover:underline">Feed Management</a>
        <a href="#sales" className="hover:underline">Expense & Sales</a>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto py-10 px-4">
        <section id="dashboard" className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-kellyos-primary">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
              <div className="text-lg font-medium">Daily Egg Production</div>
              <div className="text-3xl font-bold mt-2">--</div>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
              <div className="text-lg font-medium">Number of Birds</div>
              <div className="text-3xl font-bold mt-2">--</div>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
              <div className="text-lg font-medium">Mortality Records</div>
              <div className="text-3xl font-bold mt-2">--</div>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
              <div className="text-lg font-medium">Feed Usage Overview</div>
              <div className="text-3xl font-bold mt-2">--</div>
            </div>
          </div>
          <div className="mt-6">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-yellow-800 rounded">
              Alerts/Notes: <span className="font-semibold">No alerts</span>
            </div>
          </div>
        </section>

        <section id="egg" className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-kellyos-primary">Egg Production Records</h2>
          <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
            <div className="mb-2">Input eggs collected per day</div>
            <input type="number" placeholder="Eggs collected today" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Track total eggs per week/month</div>
            <div className="text-lg font-bold mt-2">--</div>
            {/* Optional: Graphs/charts for egg trends */}
          </div>
        </section>

        <section id="birds" className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-kellyos-primary">Bird Management</h2>
          <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
            <div className="mb-2">Add/update total number of layers</div>
            <input type="number" placeholder="Total layers" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Record new stock or bird reduction</div>
            <input type="number" placeholder="New stock / reduction" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Track mortalities</div>
            <input type="number" placeholder="Mortalities today" className="border rounded px-3 py-2 w-full" />
          </div>
        </section>

        <section id="feed" className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-kellyos-primary">Feed Management</h2>
          <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
            <div className="mb-2">Record amount of feed purchased</div>
            <input type="number" placeholder="Feed purchased (kg)" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Feed consumed per day</div>
            <input type="number" placeholder="Feed consumed today (kg)" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Remaining feed estimation</div>
            <div className="text-lg font-bold mt-2">--</div>
            <div className="mt-4">Feed efficiency calculations (optional)</div>
            <div className="text-lg font-bold mt-2">--</div>
          </div>
        </section>

        <section id="sales" className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-kellyos-primary">Expense & Sales Tracking</h2>
          <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6">
            <div className="mb-2">Record sales of eggs</div>
            <input type="number" placeholder="Eggs sold today" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Record expenses (feed, labour, etc.)</div>
            <input type="number" placeholder="Expenses today" className="border rounded px-3 py-2 w-full" />
            <div className="mt-4">Profit overview</div>
            <div className="text-lg font-bold mt-2">--</div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-8 bg-white dark:bg-zinc-900 text-center text-sm text-kellyos-secondary border-t mt-8">
        Powered by Kelly Work Operating Systems (KellyOS)
      </footer>
    </div>
  );
}
