import React from "react";

const About = () => {
  return (
    <div
      className="flex h-screen"
      style={{
        backgroundImage:
          'url("https://t3.ftcdn.net/jpg/05/39/65/40/360_F_539654005_M7XZRGAG3TAarymgapSSgSUdgkNKQL2G.jpg")',
          backgroundSize:"Cover"
      }}
    >
      <div className="mx-5 my-2 p-5">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
          beatae voluptatibus quidem, minus nobis totam neque eius similique
          nesciunt doloribus consectetur fuga modi tempora rerum aliquam natus
          obcaecati quasi eum! Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Necessitatibus tenetur ut voluptatem possimus soluta
          fugiat aliquid est esse. Ad quas unde voluptate inventore praesentium
          sint beatae ipsam ipsum corrupti quibusdam?
        </p>
        <button className="bg-blue-600 rounded-lg px-5 m-2 py-2">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default About;
