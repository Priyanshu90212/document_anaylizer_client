// 'use client';
// import { useState } from "react";
// import { FaUpload } from "react-icons/fa";
// import { FiFileText, FiGitPullRequest, FiMenu, FiX } from "react-icons/fi";
// import Logo from "./Logo";
// import Link from "next/link";

// const navItems = [
//   {label: "Upload", href: "/",  icon: FaUpload},
//   { label: "Documents", href: "/documents", icon: FiFileText },
//   { label: "Compare", href: "/compare", icon: FiGitPullRequest },
// ];

// const Navbar = () => {
//   const [activePath, setActivePath] = useState("/");
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   return (
//     <nav className="w-full bg-primary-medium text-white border-b border-gray-200 px-4 sm:px-6">
//       <div className="flex items-center justify-between h-16 max-w-6xl mx-auto">
//         {/* Logo */}
//         <a href="/" className="text-lg font-semibold text-gray-900">
//           <Logo/>
//         </a>

//         {/* Desktop nav */}
//         <div className="hidden md:flex items-center gap-1">
//           {navItems.map(({ label, href, icon: Icon }) => {
//             const isActive = activePath === href;
//             return (
//                <Link
//                 key={href}
//                 href={href}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setActivePath(href);
//                 }}
//                 className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
//                   isActive
//                     ? "bg-primary text-white"
//                     : "text-white hover:bg-primary-muted"
//                 }`}
//               >
//                 <Icon size={16} />
//                 {label}
//               </Link>
//             );
//           })}
//         </div>

//         {/* Mobile toggle */}
//         <button
//           className="md:hidden text-gray-600"
//           onClick={() => setIsMobileOpen((prev) => !prev)}
//         >
//           {isMobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
//         </button>
//       </div>

//       {/* Mobile nav */}
//       {isMobileOpen && (
//         <div className="md:hidden pb-3 flex flex-col gap-1">
//           {navItems.map(({ label, href, icon: Icon }) => {
//             const isActive = activePath === href;
//             return (
//               <Link
//                 key={href}
//                 href={href}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   setActivePath(href);
//                   setIsMobileOpen(false);
//                 }}
//                 className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
//                   isActive
//                     ? "bg-gray-900 text-white"
//                     : "text-gray-600 hover:bg-gray-100"
//                 }`}
//               >
//                 <Icon size={16} />
//                 {label}
//               </Link>
//             );
//           })}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;