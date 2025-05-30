## Docker build command

docker build -t perplexity:latest .

docker run -d -p 8000:8000 -e OPENAI_API_KEY="" -e TAVILY_API_KEY="" --name perplexity-container perplexity:latest

docker tag perplexity:latest hiteshs0lanki/perplexity:latest

docker push hiteshs0lanki/perplexity:latest
