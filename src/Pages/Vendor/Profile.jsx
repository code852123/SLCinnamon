import React from 'react';

function VendorProfile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 mb-6 md:mb-0 md:pr-6">
            <div className="bg-gray-200 h-48 w-48 rounded-full mx-auto mb-4"></div>
            <h1 className="text-2xl font-bold text-center">Vendor Name</h1>
            <p className="text-gray-600 text-center">Electronics Supplier</p>
            
            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">Contact Information</h2>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="font-medium mr-2">Email:</span>
                  <span>vendor@example.com</span>
                </li>
                <li className="flex items-center">
                  <span className="font-medium mr-2">Phone:</span>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center">
                  <span className="font-medium mr-2">Location:</span>
                  <span>New York, NY</span>
                </li>
              </ul>
            </div>
            
            <div className="mt-6">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full">
                Edit Profile
              </button>
            </div>
          </div>
          
          <div className="md:w-2/3">
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">About</h2>
              <p className="text-gray-700">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies aliquam, nunc nisl aliquet nunc, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies aliquam, nunc nisl aliquet nunc, eget ultricies nisl nisl eget nisl.
              </p>
            </div>
            
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">Business Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-medium">Business Name</p>
                  <p className="text-gray-700">Tech Solutions Inc.</p>
                </div>
                <div>
                  <p className="font-medium">Business Type</p>
                  <p className="text-gray-700">Electronics Retailer</p>
                </div>
                <div>
                  <p className="font-medium">Year Established</p>
                  <p className="text-gray-700">2015</p>
                </div>
                <div>
                  <p className="font-medium">Tax ID</p>
                  <p className="text-gray-700">XX-XXXXXXX</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-3">Performance Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-100 p-4 rounded-lg text-center">
                  <p className="text-gray-600">Orders Completed</p>
                  <p className="text-2xl font-bold">245</p>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg text-center">
                  <p className="text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold">4.8/5</p>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg text-center">
                  <p className="text-gray-600">Response Time</p>
                  <p className="text-2xl font-bold">2h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VendorProfile;
