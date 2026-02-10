const api_base = 'https://openapi.programming-hero.com/api/phero-tube';

let currentVideos = []

const showLoader = () => {
  document.getElementById('loader').classList.remove('hidden')
  document.getElementById('video-container').classList.add('hidden')
}

const hideLoader = () => {
  document.getElementById('loader').classList.add('hidden')
  document.getElementById('video-container').classList.remove('hidden')
}

const displayVideos = (categoryVideos) => {
  const videoContainer = document.getElementById('video-container')
  videoContainer.innerHTML = ''
  currentVideos = categoryVideos || [] // dry => don't repeat yourself
  // console.log(currentVideos);
}

const loadCategoryVideos = async  (categoryId) => {
  showLoader()
  // console.log(categoryId);
  try {
    const response = await fetch(`${api_base}/category/${categoryId}`)
    // console.log(response); // response after click
    const data = await response.json()
    const {category} = data;
    // console.log(category);
    displayVideos(category);
  } 
  catch (error) {
    console.error('error loading categories', error)
  }
  finally{
    hideLoader()
  }
}

const displayCategories = (categories = []) => {
  const categoryContainer = document.getElementById('category-container')
  // console.log(categories);
  categories.forEach(category => {
    // console.log(category);
    const button = document.createElement('button')
    button.id = `btn-${category.category_id}`
    // console.log(button.id);
    button.className = "px-6 py-2.5 bg-[#151520] border border-[#2a2a3e] text-gray-300 font-medium rounded-full whitespace-nowrap hover:border-[#ff1f3d] hover:text-white hover:-translate-y-0.5 transition-all duration-300";
    // console.log(button);
    button.textContent = category.category;
    // console.log(button.textContent);
    button.onclick = () => loadCategoryVideos(category.category_id)
    categoryContainer.appendChild(button);
  })
}


const loadCategories = async () => {
  try {
    const response = await fetch(`${api_base}/categories`)
    // console.log(response);
    const data = await response.json()
    // console.log(data);
    const {categories} = data  
    // console.log(data.categories);
    // console.log(categories);
    displayCategories(categories)

  } catch (error) {
    console.error('error loading catefories', error);
  }
}


const initialApp = async () => {
  await loadCategories()
}

initialApp()