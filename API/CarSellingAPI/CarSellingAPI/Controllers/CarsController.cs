using CarSellingAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace CarSellingAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CarsController : ControllerBase
    {
        private static readonly List<Car> Cars = new()
        {
            new Car
            {
                Id = 1,
                Make = "Toyota",
                Model = "Corolla",
                Year = 2022,
                Price = 3500000,
                
            },
            new Car
            {
                Id = 2,
                Make = "Honda",
                Model = "Civic",
                Year = 2021,
                Price = 4200000,
               
            }
        };

        private static int _nextId = 3;

       
        [HttpGet]
        public IActionResult GetCars()
        {
            return Ok(Cars);
        }

        [HttpPost]
        public IActionResult CreateCar([FromBody] Car car)
        {
            car.Id = _nextId++;
            Cars.Add(car);

            return CreatedAtAction(nameof(GetCars), new { id = car.Id }, car);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteCar(int id)
        {
            var car = Cars.FirstOrDefault(c => c.Id == id);

            if (car == null)
                return NotFound();

            Cars.Remove(car);
            return NoContent();
        }
    }
}
