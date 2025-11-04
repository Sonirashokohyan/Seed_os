import TeacherPic from "@shared/Images/teacher.png";
import StudentPic from "@shared/Images/student.png";
import GalleryPic from "@shared/Images/gallery.png";

interface ProfileImage { id: string; url: string; isGallery?: boolean; }

export const sampleImages: ProfileImage[] = [
  { id: 'gallery', url: GalleryPic, isGallery: true },
  { id: 'teacher1', url: TeacherPic },
  { id: 'student1', url: StudentPic },
  { id: 'teacher2', url: TeacherPic },
  { id: 'student2', url: StudentPic },
  { id: 'teacher3', url: TeacherPic },
  { id: 'student3', url: StudentPic },
  { id: 'teacher4', url: TeacherPic },
  { id: 'student4', url: StudentPic },
  { id: 'teacher5', url: TeacherPic },
  { id: 'student5', url: StudentPic },
  { id: 'teacher6', url: TeacherPic },
];