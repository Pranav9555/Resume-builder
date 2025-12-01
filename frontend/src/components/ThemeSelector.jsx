// import { useRef, useState } from "react";
// import { DUMMY_RESUME_DATA, resumeTemplates } from "../utils/data";
// import { Check } from "lucide-react";
// import RenderResume from "./RenderResume";

// const TAB_DATA = [{label : 'Templates'}]

// const ThemeSelector({selectedTheme,setSelectedTheme,resumeData,onClose}) => {

//   const resumeRef = useRef(null);
//   const [baseWidth,setBaseWidth] = useState(800);

//   //selected template using id
//   const initialIndex = resumeTemplates.findIndex(t => t.id === selectedTheme)
//   const [selectedTheme,setSelectedTheme] = useState({
//     theme : selectedTheme || resumeTemplates[0]?.id || "",
//     index : initialIndex >= 0 ? initialIndex : 0
//   })

//   const [tabValue,setTabValue] = useState('Templates');

//   const handleThemeSelection = () => {
//     setSelectedTheme(selectedTemplated)
//   }

//   const updateResumeWidth = () => {
//     if(resumeRef.current) {
//       setBaseWidth(resumeRef.current.offsetWidth);
//     }
//   }


//   return ( 
//     <div className="max-w-7xl mx-auto px-4">
//       {/* header  */}
//       <div className="flex flex-col sm-flex-row items-start sm:items-center justify-between gap-4 mb-5 p-4 sm:p-6 bg-gradient-to-r from-white to-violet-50 rounded-2xl border border-violet-100">
//         <Tabs tabs={TAB_DATA} activeTab={tabValue} setActiveTab={setActiveTab} />

//         <button className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg hover: shadow-xl" onClick={handleThemeSelection}>
//           <Check size={10} />Apply changes
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg-gap-8">
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] lg:max-h-[70vh] overflow-auto p-2">
//             {resumeTemplates.map((template,index) => {
//               <TemplateCard key={`templates_${index}`}
//                   thumbnailImg={template.thumbnailing}
//                   isSelected={selectedTemplate.index === index}
//                   onSelect={() => setSelectedTemplate({
//                     theme : template.id,
//                     index : ,
//                   })}
//                   />
//             })}
//         </div>
//     {/* right area  */}
//     <div className="lg: col-span-3 bg-white rounded-2xl border border-gray-100 p-4 sm:p-6"  ref={resumeRef}>
//       <RenderResume templateId={selectedTemplate?.theme || ""}
//        resumeData={resumeData || DUMMY_RESUME_DATA}
//        containerWidth={baseWidth}
//       />
//     </div>
//       </div>
//     </div>

//    );
// }

// export default ThemeSelector;

import { useRef, useState, useEffect } from "react";
import { DUMMY_RESUME_DATA, resumeTemplates } from "../utils/data";
import { Check } from "lucide-react";
import RenderResume from "./RenderResume";
import Tabs from "./Tabs"; // Assuming you have a Tabs component
import { TemplateCard } from "./Cards";
// import TemplateCard from "./TemplateCard"; // Assuming you have this too

const TAB_DATA = [{ label: "Templates" }];

const ThemeSelector = ({ selectedTheme, setSelectedTheme, resumeData, onClose }) => {
  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);

  const initialIndex = resumeTemplates.findIndex((t) => t.id === selectedTheme);
  const [selectedTemplate, setSelectedTemplate] = useState({
    theme: selectedTheme || resumeTemplates[0]?.id || "",
    index: initialIndex >= 0 ? initialIndex : 0,
  });

  const [tabValue, setTabValue] = useState("Templates");

  const handleThemeSelection = () => {
    setSelectedTheme(selectedTemplate.theme); // Return only the theme ID
    onClose()
  };

  const updateResumeWidth = () => {
    if (resumeRef.current) {
      setBaseWidth(resumeRef.current.offsetWidth);
    }
  };

  useEffect(() => {
    updateResumeWidth()
    window.addEventListener("resize",updateResumeWidth)
    return () => {
      window.removeEventListener("resize",updateResumeWidth)
    }
  },[])

  useEffect(() => {
    updateResumeWidth();
    window.addEventListener("resize", updateResumeWidth);
    return () => window.removeEventListener("resize", updateResumeWidth);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 p-4 sm:p-6 bg-gradient-to-r from-white to-violet-50 rounded-2xl border border-violet-100">
        <Tabs tabs={TAB_DATA} activeTab={tabValue} setActiveTab={setTabValue} />
        <button
          className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-lg"
          onClick={handleThemeSelection}
        >
          <Check size={16} />
          Apply changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
        {/* Left: Template List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] lg:max-h-[70vh] overflow-auto p-2">
            {resumeTemplates.map((template, index) => (
              <TemplateCard
                key={`templates_${index}`}
                thumbnailImg={template.thumbnailImg}
                isSelected={selectedTemplate.index === index}
                onSelect={() =>
                  setSelectedTemplate({
                    theme: template.id,
                    index: index,
                  })
                }
              />
            ))}
          </div>
        </div>

        {/* Right: Resume Preview */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 p-4 sm:p-6" ref={resumeRef}>
          <RenderResume
            templateId={selectedTemplate?.theme || ""}
            resumeData={resumeData || DUMMY_RESUME_DATA}
            containerWidth={baseWidth}
          />
        </div>
      </div>
    </div>
  );
};

export default ThemeSelector;
