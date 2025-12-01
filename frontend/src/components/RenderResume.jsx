import TemplateOne from "./TemplateOne"
import TemplateThree from "./TemplateThree"
import TemplateTwo from "./TemplateTwo"

const RenderResume = ({templateId,resumeData,containerWidth}) => {
  const colorPalette = resumeData?.template?.colorPalette || [];
  
  // Map theme names to template IDs
  const getTemplateId = (theme) => {
    switch(theme) {
      case 'modern':
      case '01':
        return '01';
      case 'classic':
      case '02':
        return '02';
      case 'creative':
      case '03':
        return '03';
      default:
        return '01';
    }
  };

  const actualTemplateId = getTemplateId(templateId);

     switch(actualTemplateId) {
      case '01' : 
      return (
        <TemplateOne resumeData={resumeData} colorPalette={colorPalette} containerWidth={containerWidth} />
      )

      case '02' : 
      return (
         <TemplateTwo resumeData={resumeData} colorPalette={colorPalette} containerWidth={containerWidth} />
      )

      case '03' :
        return (
          <TemplateThree resumeData={resumeData} colorPalette={colorPalette} containerWidth={containerWidth} />
        )

        default : 
          return (
            <TemplateOne resumeData={resumeData} colorPalette={colorPalette} containerWidth={containerWidth} />
          )
     }

}

export default RenderResume;