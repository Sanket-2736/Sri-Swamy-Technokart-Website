import { Calendar, User, Tag } from "lucide-react";
import { blogs } from "../assets/constants";

export default function Blog() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 mt-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Latest Blogs</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover border-b"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
              <p className="text-gray-600 mb-4">{blog.description}</p>

              {/* Blog Meta */}
              <div className="flex items-center text-sm text-gray-500 gap-4 mb-4">
                <span className="flex items-center gap-1">
                  <User size={16} /> {blog.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} /> {blog.date}
                </span>
              </div>

              <div className="flex gap-2 flex-wrap">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-1 text-xs px-2 py-1 bg-gray-100 rounded-md text-gray-600"
                  >
                    <Tag size={14} /> {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">Get the latest articles delivered straight to your inbox</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 bg-white focus:ring-white focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}
