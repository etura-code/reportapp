// import React from 'react'
import { Icon } from "@iconify/react";
import { Link } from 'react-router-dom';

// Adjust the './path/to/component' based on your actual folder structure
import { StatsCard } from './components/statsCard';
import { reportStats } from './data/recentReports';



export const staffReport = () => {
  return (

    <main>

    
      {/* Greeting & Action */}
      <div className="mb-8 flex items-center justify-between">
        {/* Greeting */}
        <div>
          <p className="text-sm text-gray-400">Welcome back 👋</p>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Mrs <span className="text-green-400">Sold Out</span>
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's an overview of today's reports.
          </p>
        </div>

        {/* Add Report Button */}
        
<Link
  to="/upload"
  className="flex items-center gap-2 rounded-lg bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-green-600 hover:shadow-xl active:scale-95"
>
  <Icon
    icon="solar:upload-minimalistic-bold"
    className="text-lg"
  />
  <span>upload Report</span>
</Link>

      </div>

    
      <section>
      <h4 className=''>Reports Overview</h4>

<div className="grid grid-cols-2 gap-4 md:grid-cols-4">
  {reportStats.map((stat) => (
    <StatsCard key={stat.title} {...stat} />
  ))}
</div>


      </section>




  <section className='flex items-center justify-between mt-[3rem]'>
    <div>
      <h1 className='text-green-400 font-bold mt-6'>Recent Reports</h1>
    </div>


<div className="flex flex-wrap items-center gap-3">
  <button
    type="button"
    className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
  >
    <Icon icon="mdi:filter-variant" className="h-4 w-4" />
    Filter
  </button>

  <div className="flex flex-wrap items-center gap-2">
    <div className="relative">
      <label htmlFor="filter-timeframe" className="sr-only">Timeframe</label>
      <select
        id="filter-timeframe"
        name="timeframe"
        className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Time</option>
        <option value="today">Today</option>
        <option value="this-week">This Week</option>
        <option value="last-week">Last Week</option>
        <option value="this-month">This Month</option>
        <option value="last-month">Last Month</option>
        <option value="ytd">Year to Date</option>
      </select>
      <Icon icon="mdi:chevron-down" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>

    <div className="relative">
      <label htmlFor="filter-department" className="sr-only">Department</label>
      <select
        id="filter-department"
        name="department"
        className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Departments</option>
        <option value="hr">Human Resources</option>
        <option value="engineering">Engineering</option>
        <option value="assets">Asset Management</option>
      </select>
      <Icon icon="mdi:chevron-down" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>

    <div className="relative">
      <label htmlFor="filter-status" className="sr-only">Status</label>
      <select
        id="filter-status"
        name="status"
        className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending Review</option>
        <option value="approved">Approved</option>
        <option value="overdue">Overdue</option>
      </select>
      <Icon icon="mdi:chevron-down" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>
  </div>
</div>
  </section>





<section className='mt-5'>
{/* import { Icon } from "@iconify/react"; */}

<table className="w-full overflow-hidden rounded-lg border-collapse">
  <thead className="bg-gray-100">
    <tr>
      <th className="px-4 py-3 text-left">ID</th>
      <th className="px-4 py-3 text-left">Report</th>
      <th className="px-4 py-3 text-left">Status</th>
      <th className="px-4 py-3 text-left">Date</th>
      <th className="px-4 py-3 text-left">Priority</th>
      <th className="px-4 py-3 text-left">Assigned To</th>
      <th className="px-4 py-3 text-left">Sender's Name</th>
      <th className="px-4 py-3 text-center">Action</th>
    </tr>
  </thead>

  <tbody>
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3">#001</td>
      <td className="px-4 py-3">Broken Street Light</td>
      <td className="px-4 py-3 text-yellow-600 font-medium">Pending</td>
      <td className="px-4 py-3">06 Jul 2026</td>
      <td className="px-4 py-3 text-red-600 font-medium">High</td>
      <td className="px-4 py-3">John Doe</td>
      <td className="px-4 py-3">Michael James</td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-center gap-3">
          <Icon icon="mdi:eye-outline" className="cursor-pointer text-xl text-blue-600 hover:text-blue-800" />
          <Icon icon="mdi:pencil-outline" className="cursor-pointer text-xl text-green-600 hover:text-green-800" />
          <Icon icon="mdi:delete-outline" className="cursor-pointer text-xl text-red-600 hover:text-red-800" />
        </div>
      </td>
    </tr>

    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3">#002</td>
      <td className="px-4 py-3">Road Damage</td>
      <td className="px-4 py-3 text-green-600 font-medium">Resolved</td>
      <td className="px-4 py-3">05 Jul 2026</td>
      <td className="px-4 py-3 text-yellow-600 font-medium">Medium</td>
      <td className="px-4 py-3">Sarah Johnson</td>
      <td className="px-4 py-3">David Williams</td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-center gap-3">
          <Icon icon="mdi:eye-outline" className="cursor-pointer text-xl text-blue-600 hover:text-blue-800" />
          <Icon icon="mdi:pencil-outline" className="cursor-pointer text-xl text-green-600 hover:text-green-800" />
          <Icon icon="mdi:delete-outline" className="cursor-pointer text-xl text-red-600 hover:text-red-800" />
        </div>
      </td>
    </tr>

    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3">#003</td>
      <td className="px-4 py-3">Flooded Drainage</td>
      <td className="px-4 py-3 text-red-600 font-medium">Rejected</td>
      <td className="px-4 py-3">04 Jul 2026</td>
      <td className="px-4 py-3 text-green-600 font-medium">Low</td>
      <td className="px-4 py-3">Peter Wilson</td>
      <td className="px-4 py-3">Grace Adams</td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-center gap-3">
          <Icon icon="mdi:eye-outline" className="cursor-pointer text-xl text-blue-600 hover:text-blue-800" />
          <Icon icon="mdi:pencil-outline" className="cursor-pointer text-xl text-green-600 hover:text-green-800" />
          <Icon icon="mdi:delete-outline" className="cursor-pointer text-xl text-red-600 hover:text-red-800" />
        </div>
      </td>
    </tr>

    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3">#004</td>
      <td className="px-4 py-3">Traffic Light Failure</td>
      <td className="px-4 py-3 text-yellow-600 font-medium">Pending</td>
      <td className="px-4 py-3">03 Jul 2026</td>
      <td className="px-4 py-3 text-red-600 font-medium">High</td>
      <td className="px-4 py-3">Emily Brown</td>
      <td className="px-4 py-3">Daniel Smith</td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-center gap-3">
          <Icon icon="mdi:eye-outline" className="cursor-pointer text-xl text-blue-600 hover:text-blue-800" />
          <Icon icon="mdi:pencil-outline" className="cursor-pointer text-xl text-green-600 hover:text-green-800" />
          <Icon icon="mdi:delete-outline" className="cursor-pointer text-xl text-red-600 hover:text-red-800" />
        </div>
      </td>
    </tr>
  </tbody>
</table>



{/* <table>
  <thead className='flex gap-8'>
    <td>Id</td>
    <td>Report</td>
    <td>Priority</td>
    <td>Status</td>
    <td>Date</td>
    <td>Action</td>
  </thead>
</table> */}
</section>




    <section className='border'>
        

    </section>



    </main>

  )
}




